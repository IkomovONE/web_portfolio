import "server-only";

import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { ProjectImage } from "@/data/portfolio";

const MAX_FILE_BYTES = 8 * 1024 * 1024;
const acceptedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function storeImage(file: File): Promise<ProjectImage> {
  if (!acceptedTypes.has(file.type)) throw new Error("Choose a JPEG, PNG or WebP image.");
  if (file.size === 0 || file.size > MAX_FILE_BYTES) throw new Error("Images must be smaller than 8 MB.");

  const input = Buffer.from(await file.arrayBuffer());
  const output = await sharp(input, { failOn: "error", limitInputPixels: 50_000_000 })
    .rotate()
    .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 84 })
    .toBuffer({ resolveWithObject: true });
  const filename = `${Date.now()}-${randomBytes(12).toString("hex")}.webp`;
  const directory = path.join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true, mode: 0o755 });
  await writeFile(path.join(directory, filename), output.data, { mode: 0o644, flag: "wx" });

  return {
    src: `/uploads/${filename}`,
    alt: "Portfolio image",
    width: output.info.width,
    height: output.info.height,
  };
}

export async function removeStoredImage(src: string) {
  if (!/^\/uploads\/[a-zA-Z0-9-]+\.webp$/.test(src)) return;
  const filename = src.slice("/uploads/".length);
  const target = path.join(process.cwd(), "public", "uploads", filename);
  await unlink(target).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
  });
}
