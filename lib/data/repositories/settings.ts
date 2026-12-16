import { readJson, writeJson } from "../json-store";
import type { OrgSettings } from "@/lib/types/settings";

const FILE = "settings.json";

async function get(): Promise<OrgSettings> {
  return readJson<OrgSettings>(FILE);
}

async function update(patch: Partial<OrgSettings>): Promise<OrgSettings> {
  const current = await get();
  const next = { ...current, ...patch };
  await writeJson(FILE, next);
  return next;
}

export const settingsRepo = { get, update };
