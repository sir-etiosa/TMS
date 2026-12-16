import { Switch } from "@/components/ui/Switch";
import { TextField } from "@/components/ui/TextField";
import type { OrgSettings } from "@/lib/types/settings";

interface NotificationFieldsProps {
  values: OrgSettings;
  onChange: (patch: Partial<OrgSettings>) => void;
}

export function NotificationFields(props: NotificationFieldsProps) {
  const { values, onChange } = props;

  return (
    <div className="flex flex-col divide-y divide-border">
      <Switch
        label="Email alerts"
        checked={values.notifyEmail}
        onChange={(checked) => onChange({ notifyEmail: checked })}
      />
      <Switch
        label="SMS alerts"
        checked={values.notifySms}
        onChange={(checked) => onChange({ notifySms: checked })}
      />
      <Switch
        label="Webhook alerts"
        checked={values.notifyWebhook}
        onChange={(checked) => onChange({ notifyWebhook: checked })}
      />
      {values.notifyWebhook && (
        <div className="pt-3">
          <TextField
            label="Webhook URL"
            placeholder="https://your-app.com/webhooks/jetsoftpay"
            value={values.webhookUrl}
            onChange={(event) => onChange({ webhookUrl: event.target.value })}
          />
        </div>
      )}
    </div>
  );
}
