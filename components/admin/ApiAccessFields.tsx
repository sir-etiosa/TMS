import { Button } from "@/components/ui/Button";
import type { OrgSettings } from "@/lib/types/settings";

interface ApiAccessFieldsProps {
  values: OrgSettings;
}

export function ApiAccessFields({ values }: ApiAccessFieldsProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-text">Live API key</p>
        <p className="font-mono text-sm text-text-muted">
          {values.apiKeyMasked}
        </p>
      </div>
      <Button variant="secondary" type="button">
        Rotate key
      </Button>
    </div>
  );
}
