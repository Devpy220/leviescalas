export const SHUTDOWN_DATE_ISO = "2026-12-21T23:59:59-03:00";
export const SHUTDOWN_DATE = new Date(SHUTDOWN_DATE_ISO);
export const SHUTDOWN_DISMISS_STORAGE_KEY = "levi-shutdown-notice-dismissed-day";

export function isShutdown(now: Date = new Date()): boolean {
  return now.getTime() > SHUTDOWN_DATE.getTime();
}

export function getBrazilDayKey(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const year = parts.find((p) => p.type === "year")?.value ?? "";
  const month = parts.find((p) => p.type === "month")?.value ?? "";
  const day = parts.find((p) => p.type === "day")?.value ?? "";
  return `${year}-${month}-${day}`;
}

export function shouldShowShutdownNotice(
  dismissedDay: string | null,
  now: Date = new Date(),
): boolean {
  if (isShutdown(now)) return false;
  return dismissedDay !== getBrazilDayKey(now);
}

export function getDismissedShutdownDay(): string | null {
  try {
    return window.localStorage.getItem(SHUTDOWN_DISMISS_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function markShutdownNoticeDismissed(now: Date = new Date()): void {
  try {
    window.localStorage.setItem(SHUTDOWN_DISMISS_STORAGE_KEY, getBrazilDayKey(now));
  } catch {
    // Storage unavailable (private browsing / restricted context)
  }
}