export const SOS_COUNTDOWN_SECONDS = 3;
export const CHECKIN_GRACE_SECONDS = 30;
export const VIBRATION_PATTERN = [200, 100, 200, 100, 400];
export function isImmediateDanger(text: string) {
  return /follow(?:ed|ing)|unsafe cab|threat(?:en)?|attack|immediate danger|help me|trapped|stalk|पीछा|खतरा|हमला|असुरक्षित|बचाओ/i.test(text);
}
export function checkinPhase(deadline: number, now: number) {
  if (now < deadline) return "running";
  if (now < deadline + CHECKIN_GRACE_SECONDS * 1000) return "prompt";
  return "prepare";
}
export const whatsappHref = (phone: string, body: string) =>
  `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(body)}`;
export async function shareText(text: string) {
  if (navigator.share) {
    try { await navigator.share({ title: "SHAKTI", text }); return "shared"; }
    catch (error) { if (error instanceof Error && error.name === "AbortError") return "cancelled"; }
  }
  await navigator.clipboard.writeText(text);
  return "copied";
}