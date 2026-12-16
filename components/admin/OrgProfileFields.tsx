import { TextField } from "@/components/ui/TextField";
import type { OrgSettings } from "@/lib/types/settings";

interface OrgProfileFieldsProps {
  values: OrgSettings;
  onChange: (patch: Partial<OrgSettings>) => void;
}

export function OrgProfileFields(props: OrgProfileFieldsProps) {
  const { values, onChange } = props;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <TextField
        label="Organization name"
        value={values.orgName}
        onChange={(event) => onChange({ orgName: event.target.value })}
      />
      <TextField
        label="Support email"
        type="email"
        value={values.supportEmail}
        onChange={(event) => onChange({ supportEmail: event.target.value })}
      />
      <TextField
        label="Timezone"
        value={values.timezone}
        onChange={(event) => onChange({ timezone: event.target.value })}
      />
    </div>
  );
}
