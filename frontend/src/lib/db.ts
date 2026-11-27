import "server-only";

import Database from "better-sqlite3";
import { chmodSync, mkdirSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { seedContent, type SiteContent } from "@/lib/content";

const localImagePath = z.string().regex(/^\/(images|uploads)\/[a-zA-Z0-9_./-]+$/).max(500);
const imageSchema = z.object({
  src: localImagePath,
  alt: z.string().min(1).max(500),
  width: z.number().int().min(1).max(10000),
  height: z.number().int().min(1).max(10000),
});
const url = z.string().max(1000).refine((value) => {
  if (value === "") return true;
  if (!URL.canParse(value)) return false;
  return ["http:", "https:"].includes(new URL(value).protocol);
}, "Invalid URL");

const contentSchema = z.object({
  personalInfo: z.object({
    name: z.string().min(1).max(100),
    title: z.string().min(1).max(200),
    tagline: z.string().min(1).max(1000),
    email: z.string().email().max(320),
    phone: z.string().max(50),
    github: url,
    linkedin: url,
    twitter: url,
    location: z.string().max(200),
    avatar: localImagePath,
    avatarWidth: z.number().int().min(1).max(10000),
    avatarHeight: z.number().int().min(1).max(10000),
  }),
  about: z.object({
    description: z.string().min(1).max(20000),
    focus: z.array(z.object({ title: z.string().min(1).max(200), detail: z.string().min(1).max(2000) })).max(50),
    highlights: z.array(z.string().max(1000)).max(50),
    education: z.array(z.object({
      degree: z.string().min(1).max(300),
      school: z.string().min(1).max(300),
      year: z.string().min(1).max(100),
    })).max(50),
  }),
  skills: z.object({
    frontend: z.array(z.string().min(1).max(100)).max(100),
    backend: z.array(z.string().min(1).max(100)).max(100),
    devops: z.array(z.string().min(1).max(100)).max(100),
    tools: z.array(z.string().min(1).max(100)).max(100),
  }),
  exploring: z.array(z.string().min(1).max(100)).max(100),
  projects: z.array(z.object({
    id: z.number().int().positive(),
    title: z.string().min(1).max(300),
    description: z.string().min(1).max(10000),
    tags: z.array(z.string().min(1).max(100)).max(50),
    github: url,
    demo: url,
    images: z.array(imageSchema).max(50),
  })).max(200),
  experience: z.array(z.object({
    id: z.number().int().positive(),
    role: z.string().min(1).max(300),
    company: z.string().min(1).max(300),
    period: z.string().min(1).max(100),
    location: z.string().min(1).max(300),
    description: z.array(z.string().min(1).max(2000)).max(50),
  })).max(100),
  recommendations: z.array(z.object({
    name: z.string().min(1).max(200),
    role: z.string().min(1).max(500),
    text: z.string().min(1).max(10000),
  })).max(100),
  languages: z.array(z.object({ name: z.string().min(1).max(100), level: z.string().min(1).max(100) })).max(50),
  nowItems: z.array(z.object({ label: z.string().min(1).max(100), text: z.string().min(1).max(2000) })).max(20),
  posts: z.array(z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(200),
    title: z.string().min(1).max(500),
    excerpt: z.string().min(1).max(3000),
    date: z.string().date(),
    source: z.string().max(500).optional(),
    body: z.array(z.string().min(1).max(10000)).min(1).max(200),
    images: z.array(imageSchema).max(50).optional(),
  })).max(500),
});

declare global {
  var portfolioDatabase: Database.Database | undefined;
}

function createDatabase() {
  const configuredPath = process.env.DATABASE_PATH || "./data/portfolio.db";
  // DATABASE_PATH is an intentional runtime setting; do not trace the whole
  // project into serverless deployments because this local path is dynamic.
  const filename = path.isAbsolute(configuredPath)
    ? configuredPath
    : path.join(/* turbopackIgnore: true */ process.cwd(), configuredPath);
  if (filename !== ":memory:") mkdirSync(path.dirname(filename), { recursive: true, mode: 0o700 });

  const database = new Database(filename);
  if (filename !== ":memory:") chmodSync(filename, 0o600);
  database.pragma("journal_mode = WAL");
  database.pragma("busy_timeout = 5000");
  database.pragma("foreign_keys = ON");
  database.exec(`
    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      content TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS author_sessions (
      token_hash TEXT PRIMARY KEY,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS author_sessions_expiry ON author_sessions(expires_at);
    CREATE TABLE IF NOT EXISTS login_attempts (
      client_key TEXT PRIMARY KEY,
      failures INTEGER NOT NULL,
      window_started INTEGER NOT NULL,
      locked_until INTEGER NOT NULL DEFAULT 0
    );
  `);

  const existing = database.prepare("SELECT content FROM site_content WHERE id = 1").get() as { content: string } | undefined;
  if (existing) contentSchema.parse(JSON.parse(existing.content));
  else database.prepare("INSERT INTO site_content (id, content) VALUES (1, ?)").run(JSON.stringify(seedContent()));

  return database;
}

export function getDb() {
  globalThis.portfolioDatabase ??= createDatabase();
  return globalThis.portfolioDatabase;
}

export function readContent(): SiteContent {
  const row = getDb().prepare("SELECT content FROM site_content WHERE id = 1").get() as { content: string } | undefined;
  if (!row) throw new Error("Portfolio content is missing");
  return contentSchema.parse(JSON.parse(row.content));
}

export function updateContent(update: (content: SiteContent) => void): SiteContent {
  const content = readContent();
  update(content);
  const valid = contentSchema.parse(content);
  getDb().prepare("UPDATE site_content SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1").run(JSON.stringify(valid));
  return valid;
}
