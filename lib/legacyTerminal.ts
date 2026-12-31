// The Legacy Terminal retires at this moment. Everything that changes at retirement reads it from here.
export const LEGACY_TERMINAL_RETIRES_AT = "2027-01-01T00:00:00Z";

export function isLegacyTerminalRetired(now: number = Date.now()): boolean {
  return now >= Date.parse(LEGACY_TERMINAL_RETIRES_AT);
}

// Endpoints only the Terminal used. Telegram webhook and broadcasts, admin, flags, build info,
// Dispatch archive and other shared endpoints are deliberately not listed, so they keep running.
const RETIRED_API = [
  "/api/auth",
  "/api/boxes",
  "/api/captcha",
  "/api/claims",
  "/api/dig",
  "/api/golden/check",
  "/api/session",
  "/api/stats/ingest",
  "/api/telegram/verify",
  "/api/terminal",
  "/api/user",
];

export function isRetiredTerminalApi(pathname: string): boolean {
  let path = pathname;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    // Keep the raw path when it is not valid percent-encoding.
  }
  path = path.replace(/\/{2,}/g, "/").toLowerCase();
  return RETIRED_API.some((prefix) => path === prefix || path.startsWith(prefix + "/"));
}
