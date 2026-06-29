import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");

async function ensureDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

export async function appendRecord<T extends Record<string, unknown>>(
  fileName: string,
  record: T
): Promise<T & { id: string; createdAt: string }> {
  await ensureDir();
  const filePath = path.join(DATA_DIR, fileName);
  let existing: Array<T & { id: string; createdAt: string }> = [];
  try {
    const raw = await readFile(filePath, "utf-8");
    existing = JSON.parse(raw);
  } catch {
    existing = [];
  }
  const entry = {
    ...record,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };
  existing.push(entry);
  await writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
  return entry;
}
