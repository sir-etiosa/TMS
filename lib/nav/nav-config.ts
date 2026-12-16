export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Analytics & Reports", href: "/analytics" },
    ],
  },
  {
    label: "Terminals",
    items: [
      { label: "Terminal Fleet", href: "/terminals/fleet" },
      { label: "Provisioning & Keys", href: "/terminals/provisioning" },
      { label: "Firmware & Updates", href: "/terminals/firmware" },
      { label: "Inventory & Dispatch", href: "/terminals/inventory" },
    ],
  },
  {
    label: "Transactions",
    items: [
      { label: "All Transactions", href: "/transactions/all" },
      { label: "Card Performance", href: "/transactions/card-performance" },
      { label: "Pay With Transfer", href: "/transactions/transfers" },
      { label: "Disputes & Reversals", href: "/transactions/disputes" },
    ],
  },
  {
    label: "Network",
    items: [
      { label: "Switches & Routing", href: "/network/routing" },
      { label: "Bank Performance", href: "/network/banks" },
      { label: "API & Provider Health", href: "/network/providers" },
    ],
  },
  {
    label: "Customers",
    items: [
      { label: "Merchants", href: "/customers/merchants" },
      { label: "Agents & Aggregators", href: "/customers/agents" },
      { label: "KYC Verification", href: "/customers/kyc" },
    ],
  },
  {
    label: "Settlement",
    items: [
      { label: "Settlement & Payouts", href: "/settlement/payouts" },
      { label: "Instant Settlement", href: "/settlement/instant" },
      { label: "Reconciliation", href: "/settlement/reconciliation" },
    ],
  },
  {
    label: "Admin",
    items: [
      { label: "Users & Roles", href: "/admin/users" },
      { label: "Audit Trail", href: "/admin/audit" },
      { label: "Settings", href: "/admin/settings" },
    ],
  },
];
