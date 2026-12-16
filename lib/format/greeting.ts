const BUSINESS_TIMEZONE = "Africa/Lagos";

export function timeOfDayGreeting(date: Date = new Date()): string {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hour12: false,
      timeZone: BUSINESS_TIMEZONE,
    }).format(date),
  );

  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function businessDateLabel(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: BUSINESS_TIMEZONE,
  }).format(date);
}
