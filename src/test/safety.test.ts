import { describe, it, expect } from "vitest";
import { SOS_COUNTDOWN_SECONDS, CHECKIN_GRACE_SECONDS, checkinPhase, isImmediateDanger, whatsappHref } from "@/lib/safety";
import { sosMessage } from "@/lib/location";
describe("Consent-first safety rules", () => {
  it("uses the requested three-second SOS countdown", () => expect(SOS_COUNTDOWN_SECONDS).toBe(3));
  it("includes captured coordinates in the prepared alert", () => expect(sosMessage({lat:28.6,lng:77.2,accuracy:10})).toContain("https://www.google.com/maps?q=28.6,77.2"));
  it("keeps alerts usable without location permission", () => expect(sosMessage(null)).toContain("location unavailable"));
  it("prompts before preparing a missed check-in alert", () => {
    expect(checkinPhase(1000,999)).toBe("running");
    expect(checkinPhase(1000,1000)).toBe("prompt");
    expect(checkinPhase(1000,1000+CHECKIN_GRACE_SECONDS*1000)).toBe("prepare");
  });
  it("detects immediate danger in English", () => expect(isImmediateDanger("I feel followed")).toBe(true));
  it("detects immediate danger in Hindi", () => expect(isImmediateDanger("कोई मेरा पीछा कर रहा है")).toBe(true));
  it("does not flag general legal questions", () => expect(isImmediateDanger("Legal rights in India")).toBe(false));
  it("prepares a WhatsApp link without sending anything", () => expect(whatsappHref("+91 9876543210","Please help")).toBe("https://wa.me/919876543210?text=Please%20help"));
});