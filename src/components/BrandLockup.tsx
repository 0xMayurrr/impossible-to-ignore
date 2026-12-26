import type { MarketRegion } from "../lib/region";

interface BrandLockupProps {
  region: MarketRegion;
  className?: string;
  iconSrc?: string;
  wordmarkSrc?: string;
  onClick?: (e: React.MouseEvent) => void;
}

function getRegionWordmarkSrc(wordmarkSrc: string, isGlobal: boolean): string {
  if (!isGlobal) return wordmarkSrc;
  if (wordmarkSrc.includes("xmas")) return "/images/one-box-wordmark-xmas.webp";
  if (wordmarkSrc.endsWith(".webp")) return "/images/one-box-wordmark.webp";
  return "/images/one-box-wordmark.png";
}

export function BrandLockup({
  region,
  className = "",
  iconSrc = "/images/oru-box-icon.png",
  wordmarkSrc = "/images/oru-box-wordmark.png",
  onClick,
}: BrandLockupProps) {
  const isGlobal = region === "global";
  const resolvedWordmarkSrc = getRegionWordmarkSrc(wordmarkSrc, isGlobal);
  return (
    <div className={`brand-lockup ${className}`.trim()} onClick={onClick}>
      <img
        src={iconSrc}
        alt={isGlobal ? "ONEBOX logo" : "ORU BOX logo"}
        className="brand-lockup__icon"
      />
      <div className="brand-lockup__text">
        <img
          src={resolvedWordmarkSrc}
          alt={isGlobal ? "one box" : "oru box"}
          className="brand-lockup__wordmark"
        />
        <span className="brand-lockup__by">
          <span>by</span>
          <img src="/images/buildicy-logo.webp" alt="BUILDICY" className="brand-lockup__by-logo" />
          <strong>BUILDICY</strong>
        </span>
      </div>
    </div>
  );
}

export function RegionToggle({
  region,
  onChange,
  compact = false,
}: {
  region: MarketRegion;
  onChange: (next: MarketRegion) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={compact ? "region-toggle region-toggle--compact" : "region-toggle"}
      role="group"
      aria-label="Market region"
    >
      <button
        type="button"
        className={region === "in" ? "region-toggle__btn region-toggle__btn--active" : "region-toggle__btn"}
        onClick={() => onChange("in")}
        aria-pressed={region === "in"}
      >
        IN
      </button>
      <button
        type="button"
        className={region === "global" ? "region-toggle__btn region-toggle__btn--active" : "region-toggle__btn"}
        onClick={() => onChange("global")}
        aria-pressed={region === "global"}
      >
        GLOBAL
      </button>
    </div>
  );
}
