export interface OrgSettings {
  orgName: string;
  supportEmail: string;
  timezone: string;
  notifyEmail: boolean;
  notifySms: boolean;
  notifyWebhook: boolean;
  webhookUrl: string;
  apiKeyMasked: string;
}
