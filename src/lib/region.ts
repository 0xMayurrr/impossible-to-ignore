import { useEffect, useState } from "react";

export type MarketRegion = "in" | "global";

const STORAGE_KEY = "buildicy_market_region";

function detectBrowserRegion(): MarketRegion {
  if (typeof window === "undefined") return "in";

  const params = new URLSearchParams(window.location.search);
  const urlRegion = params.get("region");
  if (urlRegion === "in" || urlRegion === "global") return urlRegion;

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "in" || saved === "global") return saved;

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "in";
  } catch {
    // ignore timezone lookup errors
  }

  const lang = (navigator.language || "").toLowerCase();
  if (lang.endsWith("-in")) return "in";

  return "global";
}

export function useMarketRegion(): [MarketRegion, (next: MarketRegion) => void] {
  const [region, setRegionState] = useState<MarketRegion>("in");

  useEffect(() => {
    setRegionState(detectBrowserRegion());
  }, []);

  const setRegion = (next: MarketRegion) => {
    setRegionState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  };

  return [region, setRegion];
}
