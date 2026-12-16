import type { SessionPayload } from "@/lib/auth/session";
import { Breadcrumb } from "./Breadcrumb";
import { UserMenu } from "./UserMenu";
import { ThemeToggle } from "./ThemeToggle";

interface TopbarProps {
  session: SessionPayload;
}

export function Topbar({ session }: TopbarProps) {
  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <UserMenu session={session} />
      </div>
    </header>
  );
}
