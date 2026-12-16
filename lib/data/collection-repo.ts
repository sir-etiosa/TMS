import { readJson, writeJson } from "./json-store";

interface Identifiable {
  id: string;
}

export function createCollectionRepo<T extends Identifiable>(file: string) {
  async function list(): Promise<T[]> {
    return readJson<T[]>(file);
  }

  async function get(id: string): Promise<T | null> {
    const rows = await list();
    return rows.find((row) => row.id === id) ?? null;
  }

  async function update(id: string, patch: Partial<T>): Promise<T | null> {
    const rows = await list();
    const index = rows.findIndex((row) => row.id === id);
    if (index === -1) return null;

    rows[index] = { ...rows[index], ...patch };
    await writeJson(file, rows);
    return rows[index];
  }

  async function create(row: T): Promise<T> {
    const rows = await list();
    rows.push(row);
    await writeJson(file, rows);
    return row;
  }

  return { list, get, update, create };
}
