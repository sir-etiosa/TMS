import { timeOfDayGreeting, businessDateLabel } from "@/lib/format/greeting";

interface GreetingHeaderProps {
  name: string;
}

export function GreetingHeader({ name }: GreetingHeaderProps) {
  const firstName = name.split(" ")[0];
  const greeting = timeOfDayGreeting();
  const today = businessDateLabel();

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
        Network · Today · {today}
      </p>
      <h1 className="mt-1 font-display text-2xl font-semibold text-text">
        {greeting}, {firstName}
      </h1>
      <p className="mt-1 text-sm text-text-muted">
        What went through your terminals today, how the fleet is doing, and
        what needs you right now.
      </p>
    </div>
  );
}
