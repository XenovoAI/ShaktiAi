import { useState } from "react";

export type Coords = { lat: number; lng: number; accuracy: number };
export type PermState = "idle" | "requesting" | "granted" | "denied" | "unsupported";

export function useLocation() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [state, setState] = useState<PermState>("idle");
  const [error, setError] = useState<string | null>(null);

  const request = () =>
    new Promise<Coords | null>((resolve) => {
      if (!("geolocation" in navigator)) { setState("unsupported"); resolve(null); return; }
      setState("requesting"); setError(null);
      navigator.geolocation.getCurrentPosition(
        (p) => {
          const c = { lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy };
          setCoords(c); setState("granted"); resolve(c);
        },
        (e) => { setState("denied"); setError(e.message); resolve(null); },
        { enableHighAccuracy: true, timeout: 15000 },
      );
    });
  return { coords, state, error, request };
}

export const mapsLink = (c: Coords) => `https://www.google.com/maps?q=${c.lat},${c.lng}`;
export const sosMessage = (c: Coords | null) =>
  `🚨 SOS from SHAKTI: I need help.${c ? ` My current location: ${mapsLink(c)}` : " (location unavailable)"}`;
export const smsHref = (phone: string, body: string) => `sms:${phone.replace(/\s/g, "")}?&body=${encodeURIComponent(body)}`;
