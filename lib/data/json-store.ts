import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

export async function readJson<T>(file: string): Promise<T> {
  const raw = await fs.readFile(path.join(DATA_DIR, file), "utf8");
  return JSON.parse(raw) as T;
}

export async function writeJson<T>(file: string, data: T): Promise<void> {
  const body = JSON.stringify(data, null, 2);
  await fs.writeFile(path.join(DATA_DIR, file), body, "utf8");
}
