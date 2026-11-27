import "server-only";

import { createHash, pbkdf2, randomBytes, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getDb } from "@/lib/db";

const deriveKey = promisify(pbkdf2);
const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-portfolio_author" : "portfolio_author";
const SESSION_SECONDS = 12 * 60 * 60;
const WINDOW_MS = 15 * 60 * 1000;

interface PasswordHash {
  iterations: number;
  salt: Buffer;
  expected: Buffer;
}

function parsePasswordHash(serialized: string | undefined): PasswordHash {
  // Colons avoid dotenv-expand treating PHC-style dollar separators as
  // environment variable references when Next.js loads .env.local.
  const parts = serialized?.split(":");
  if (parts?.length === 4 && parts[0] === "pbkdf2-sha256") {
    const iterations = Number(parts[1]);
    const salt = Buffer.from(parts[2], "base64url");
    const expected = Buffer.from(parts[3], "base64url");
    if (iterations >= 600000 && iterations <= 2000000 && salt.length >= 16 && expected.length === 64) {
      return { iterations, salt, expected };
    }
  }
  // A malformed or missing configuration still performs the same expensive
  // derivation, then fails without revealing which credential was wrong.
  return { iterations: 600000, salt: Buffer.alloc(16), expected: Buffer.alloc(64) };
}

async function credentialsMatch(login: string, password: string) {
  const configuredLogin = process.env.AUTHOR_LOGIN || "login-is-not-configured";
  const suppliedLoginHash = createHash("sha256").update(login).digest();
  const configuredLoginHash = createHash("sha256").update(configuredLogin).digest();
  const loginMatches = timingSafeEqual(suppliedLoginHash, configuredLoginHash);

  const { iterations, salt, expected } = parsePasswordHash(process.env.AUTHOR_PASSWORD_HASH);
  const supplied = await deriveKey(password, salt, iterations, expected.length, "sha256");
  return loginMatches && timingSafeEqual(supplied, expected);
}

interface AttemptRow {
  failures: number;
  window_started: number;
  locked_until: number;
}

function lockedFor(keys: string[]) {
  const now = Date.now();
  let longest = 0;
  const statement = getDb().prepare("SELECT failures, window_started, locked_until FROM login_attempts WHERE client_key = ?");
  for (const key of keys) {
    const row = statement.get(key) as AttemptRow | undefined;
    if (!row) continue;
    if (row.locked_until > now) longest = Math.max(longest, row.locked_until - now);
    else if (now - row.window_started > WINDOW_MS) {
      getDb().prepare("DELETE FROM login_attempts WHERE client_key = ?").run(key);
    }
  }
  return Math.ceil(longest / 1000);
}

function registerFailure(keys: string[]) {
  const now = Date.now();
  const database = getDb();
  database.transaction(() => {
    for (const key of keys) {
      const row = database.prepare("SELECT failures, window_started FROM login_attempts WHERE client_key = ?").get(key) as
        | { failures: number; window_started: number }
        | undefined;
      const recent = row && now - row.window_started <= WINDOW_MS;
      const failures = recent ? row.failures + 1 : 1;
      const limit = key === "global" ? 30 : 5;
      const lockedUntil = failures >= limit ? now + WINDOW_MS : 0;
      database.prepare(`
        INSERT INTO login_attempts (client_key, failures, window_started, locked_until)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(client_key) DO UPDATE SET
          failures = excluded.failures,
          window_started = excluded.window_started,
          locked_until = excluded.locked_until
      `).run(key, failures, recent ? row.window_started : now, lockedUntil);
    }
  })();
}

export async function authorLoginKeys() {
  const requestHeaders = await headers();
  const address = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  return [`ip:${createHash("sha256").update(address).digest("hex")}`, "global"];
}

export async function attemptAuthorLogin(login: string, password: string, keys: string[]) {
  const lockedSeconds = lockedFor(keys);
  if (lockedSeconds > 0) return { ok: false as const, error: `Too many attempts. Try again in ${lockedSeconds} seconds.` };

  if (login.length > 128 || password.length > 256 || !(await credentialsMatch(login, password))) {
    registerFailure(keys);
    return { ok: false as const, error: "Invalid login or password." };
  }

  const database = getDb();
  database.prepare("DELETE FROM login_attempts WHERE client_key = ? OR client_key = 'global'").run(keys[0]);
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const now = Date.now();
  const expiresAt = now + SESSION_SECONDS * 1000;
  database.prepare("DELETE FROM author_sessions WHERE expires_at <= ?").run(now);
  database.prepare("INSERT INTO author_sessions (token_hash, expires_at, created_at) VALUES (?, ?, ?)").run(tokenHash, expiresAt, now);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_SECONDS,
    expires: new Date(expiresAt),
    priority: "high",
  });
  return { ok: true as const };
}

export async function isAuthor() {
  // Read the cookie store before connection(), then check expiry at request
  // time rather than during the Cache Components prerender.
  const cookieStore = await cookies();
  await connection();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return false;
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const now = Date.now();
  const session = getDb().prepare("SELECT expires_at FROM author_sessions WHERE token_hash = ?").get(tokenHash) as
    | { expires_at: number }
    | undefined;
  if (!session || session.expires_at <= now) {
    if (session) getDb().prepare("DELETE FROM author_sessions WHERE token_hash = ?").run(tokenHash);
    return false;
  }
  return true;
}

export async function requireAuthor() {
  if (!(await isAuthor())) redirect("/login");
}

export async function destroyAuthorSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token && token.length <= 100) {
    const tokenHash = createHash("sha256").update(token).digest("hex");
    getDb().prepare("DELETE FROM author_sessions WHERE token_hash = ?").run(tokenHash);
  }
  cookieStore.delete(SESSION_COOKIE);
}
