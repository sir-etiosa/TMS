"use client";

import { useState } from "react";
import { useSettings } from "@/lib/api-client/settings";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { OrgProfileFields } from "./OrgProfileFields";
import { NotificationFields } from "./NotificationFields";
import { ApiAccessFields } from "./ApiAccessFields";
import type { OrgSettings } from "@/lib/types/settings";

export function SettingsPanels() {
  const { data, loading, update } = useSettings();
  const [draft, setDraft] = useState<OrgSettings | null>(null);
  const [loadedData, setLoadedData] = useState<OrgSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  if (data && data !== loadedData) {
    setLoadedData(data);
    setDraft(data);
  }

  if (loading || !draft) {
    return (
      <Card className="p-5 text-sm text-text-muted">Loading settings…</Card>
    );
  }

  function patch(partial: Partial<OrgSettings>) {
    setDraft((prev) => (prev ? { ...prev, ...partial } : prev));
  }

  async function handleSave() {
    if (!draft) return;
    setSaving(true);
    await update(draft);
    setSaving(false);
    setSavedAt(new Date().toLocaleTimeString());
  }

  return (
    <div className="flex flex-col gap-6">
      <Card className="p-5">
        <p className="font-display text-sm font-semibold text-text">
          Organization
        </p>
        <div className="mt-4">
          <OrgProfileFields values={draft} onChange={patch} />
        </div>
      </Card>

      <Card className="p-5">
        <p className="font-display text-sm font-semibold text-text">
          Notifications
        </p>
        <div className="mt-2">
          <NotificationFields values={draft} onChange={patch} />
        </div>
      </Card>

      <Card className="p-5">
        <p className="font-display text-sm font-semibold text-text">
          API access
        </p>
        <div className="mt-4">
          <ApiAccessFields values={draft} />
        </div>
      </Card>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
        {savedAt && (
          <span className="text-xs text-text-muted">Saved at {savedAt}</span>
        )}
      </div>
    </div>
  );
}
