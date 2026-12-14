/** Sends a named event to Plausible (privacy-friendly analytics), if it is switched on. Safe to call anywhere in the browser. */
export function track(event: string): void {
  if (typeof window === "undefined") return;
  const plausible = (window as unknown as { plausible?: (name: string) => void }).plausible;
  plausible?.(event);
}
