import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { CustomCursor, GrainOverlay, MagneticWrap } from "../components/MotionEffects";
import { SnowfallCanvas } from "../components/ChristmasEffects";
import { useChristmasMode } from "../lib/theme-settings";
import { useMarketRegion, type MarketRegion } from "../lib/region";
import { BrandLockup, RegionToggle } from "../components/BrandLockup";
import {
  OruboxPackageComparison,
  OruboxScopeStrip,
} from "../components/OruboxSections";
import { ONEBOX_GLOBAL_PACKAGES, ORUBOX_PACKAGES } from "../lib/orubox-data";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "ONEBOX Packages — Digital Growth Subscription Plans | BUILDICY" },
      {
        name: "description",
        content:
          "Compare ONEBOX digital growth subscription packages for India and worldwide: Digital Foundation (Starter), Digital Growth (Recommended), and Digital Scale (Pro).",
      },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: PackagesPage,
});

interface ClientPackageItem {
  number: string;
  name: string;
  positioningName?: string;
  tagline: string;
  bestFor?: string;
  solves?: string;
  ongoingValue?: string;
  setupFee: string;
  monthlyFee: string;
  christmasOffer: string;
  featured: boolean;
  badge?: string;
  setup: readonly string[];
  monthly: readonly string[];
  quoteUrl: string;
}

const CLIENT_PACKAGES_BY_REGION: Record<MarketRegion, readonly ClientPackageItem[]> = {
  in: ORUBOX_PACKAGES.map((pkg) => ({
    number: pkg.number,
    name: pkg.name,
    positioningName: pkg.positioningName,
    tagline: pkg.tagline,
    bestFor: pkg.bestFor,
    solves: pkg.solves,
    ongoingValue: pkg.ongoingValue,
    setupFee: pkg.setupFee,
    monthlyFee: pkg.monthlyFee,
    christmasOffer: pkg.christmasOffer,
    featured: pkg.featured,
    ...(pkg.badge ? { badge: pkg.badge } : {}),
    setup: pkg.setup,
    monthly: pkg.monthly,
    quoteUrl: pkg.quoteUrl,
  })),
  global: ONEBOX_GLOBAL_PACKAGES.map((pkg) => ({
    number: pkg.number,
    name: pkg.name,
    positioningName: pkg.positioningName,
    tagline: pkg.tagline,
    bestFor: pkg.bestFor,
    solves: pkg.solves,
    ongoingValue: pkg.ongoingValue,
    setupFee: pkg.setupFee,
    monthlyFee: pkg.monthlyFee,
    christmasOffer: pkg.christmasOffer,
    featured: pkg.featured,
    ...(pkg.badge ? { badge: pkg.badge } : {}),
    setup: pkg.setup,
    monthly: pkg.monthly,
    quoteUrl: pkg.quoteUrl,
  })),
};

function PackagesPage() {
  const [region, setRegion] = useMarketRegion();
  const brandLabel = "ONEBOX";
  const activePackages = CLIENT_PACKAGES_BY_REGION[region];
  const christmasMode = useChristmasMode();
  const logoIconSrc = christmasMode ? "/images/oru-box-icon-xmas.webp" : "/images/oru-box-icon.webp";
  const logoWordmarkSrc = christmasMode ? "/images/oru-box-wordmark-xmas.webp" : "/images/oru-box-wordmark.webp";

  useEffect(() => {
    const revealAllInView = () => {
      const vh = window.innerHeight || 900;
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed="true"])').forEach((el) => {
        if (el.getBoundingClientRect().top < vh + 120) {
          el.setAttribute("data-revealed", "true");
        }
      });
    };
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!targets.length) return;
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < (window.innerHeight || 900)) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 140px 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    const rafId = requestAnimationFrame(revealAllInView);
    window.addEventListener("scroll", revealAllInView, { passive: true });
    const safetyTimer = window.setTimeout(revealAllInView, 500);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", revealAllInView);
      observer.disconnect();
    };
  }, [region]);

  return (
    <main className="page-shell" style={{ background: "var(--paper)" }}>
      <GrainOverlay />
      {christmasMode && <SnowfallCanvas density={0.75} />}
      <CustomCursor />
      <header className="packages-header">
        <div className="packages-header__inner">
          <a
            href="/"
            className="brand-lockup-link"
            aria-label={`${brandLabel} by BUILDICY home`}
          >
            <BrandLockup region={region} iconSrc={logoIconSrc} wordmarkSrc={logoWordmarkSrc} />
          </a>
          <div className="packages-header__actions">
            <RegionToggle region={region} onChange={setRegion} compact />
            <a href="tel:+919150890205" className="packages-phone">
              <Phone size={13} /> +91 91508 90205
            </a>
            <a href="/" className="button button--black packages-back-btn">
              VIEW PORTFOLIO <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </header>

      <section className="packages-section" style={{ borderBottom: "none", paddingTop: "clamp(54px, 7vw, 90px)" }}>
        <div className="section-shell">
          <div className="section-heading packages-enter" style={{ marginBottom: 44 }}>
            <div>
              <p className="eyebrow">
                <span className="eyebrow__dot eyebrow__dot--pink" /> {brandLabel} · {region === "global" ? "OUTSOURCED DIGITAL PARTNERSHIPS" : "INDIA DIGITAL PACKAGES (INR)"}
              </p>
              <h2>
                {region === "global" ? (
                  <>MONTHLY<br /><span>PARTNERSHIPS.</span></>
                ) : (
                  <>GROWTH<br /><span>PACKAGES.</span></>
                )}
              </h2>
            </div>
            <div className="packages-heading-right">
              <p className="section-heading__aside">
                {region === "global" ? (
                  <>Your outsourced digital department.<br />One-time setup + ongoing monthly partnership.</>
                ) : (
                  <>Your business&apos;s digital growth team.<br />One-time setup fee + monthly subscription in INR.<br />Ad spend billed separately.</>
                )}
              </p>
              <RegionToggle region={region} onChange={setRegion} />
            </div>
          </div>

          <div className="package-grid">
            {activePackages.map((pkg, idx) => (
              <article
                className={
                  [
                    "package-card",
                    pkg.featured ? "package-card--featured" : "",
                    christmasMode ? "package-card--festive" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")
                }
                key={`${region}-${pkg.name}`}
                data-reveal="scale"
                data-reveal-delay={String(idx)}
                data-cursor={pkg.featured ? "RECOMMENDED" : "SELECT"}
              >
                {christmasMode && (
                  <img
                    src="/images/santa-hat.png"
                    alt=""
                    aria-hidden="true"
                    className="package-santa-hat"
                  />
                )}
                {christmasMode && pkg.featured && (
                  <>
                    <div className="package-card__wrap" aria-hidden="true">
                      <span className="package-ribbon package-ribbon--a" />
                      <span className="package-ribbon package-ribbon--b" />
                    </div>
                    <img
                      src="/images/christmas-bells.png"
                      alt=""
                      aria-hidden="true"
                      className="package-christmas-bells"
                    />
                  </>
                )}
                <div className="package-card__head" style={{ position: "relative", zIndex: 2 }}>
                  <div className="package-card__topline">
                    <span>{pkg.number} / {region === "global" ? "PACKAGE" : pkg.name.toUpperCase()}</span>
                    {"badge" in pkg && pkg.badge && <span className="package-badge">{pkg.badge}</span>}
                  </div>
                  <h3>{pkg.positioningName ?? pkg.name}</h3>
                  <p className="package-card__tagline">{pkg.tagline}</p>

                  <div className="packages-pricing-row">
                    <div>
                      <span className="packages-pricing-label">
                        {region === "global" ? "SETUP FEE" : "ONE-TIME SETUP"}
                      </span>
                      <strong className="packages-pricing-value">{pkg.setupFee}</strong>
                    </div>
                    <div>
                      <span className="packages-pricing-label">
                        {region === "global" ? "MONTHLY RETAINER" : "MONTHLY SUBSCRIPTION"}
                      </span>
                      <strong
                        className={
                          pkg.featured
                            ? "packages-pricing-value packages-pricing-value--accent"
                            : "packages-pricing-value"
                        }
                      >
                        {pkg.monthlyFee}
                        <span className="packages-pricing-unit">/mo</span>
                      </strong>
                    </div>
                  </div>
                  {christmasMode && (
                    <div className="package-xmas-offer">
                      <span>CHRISTMAS OFFER</span>
                      <strong>{pkg.christmasOffer}</strong>
                    </div>
                  )}

                  {pkg.bestFor && (
                    <div className="package-context">
                      <p><strong>Best for:</strong> {pkg.bestFor}</p>
                      {pkg.solves && <p><strong>Solves:</strong> {pkg.solves}</p>}
                    </div>
                  )}
                </div>

                <div className="package-card__group">
                  <h4>{region === "global" ? "SETUP & LAUNCH" : "ONE-TIME SETUP & LAUNCH"}</h4>
                  <ul>
                    {pkg.setup.map((item) => (
                      <li key={item}>
                        <Check size={14} strokeWidth={2.5} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="package-card__group">
                  <h4>{region === "global" ? "MONTHLY RETAINER" : "MONTHLY SUBSCRIPTION DELIVERABLES"}</h4>
                  <ul>
                    {pkg.monthly.map((item) => (
                      <li key={item}>
                        <Check size={14} strokeWidth={2.5} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {pkg.ongoingValue && (
                  <p className="package-ongoing-value">
                    <strong>Ongoing value:</strong> {pkg.ongoingValue}
                  </p>
                )}

                <div className="package-card__foot">
                  <a
                    className={pkg.featured ? "button button--pink package-cta" : "button button--black package-cta"}
                    href={pkg.quoteUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {region === "global" ? `CHOOSE ${pkg.name.toUpperCase()}` : `CHOOSE ${pkg.name.toUpperCase()}`} <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <OruboxScopeStrip region={region} />
          <OruboxPackageComparison region={region} />

          <div className="package-custom" data-reveal="scale">
            <div className="package-custom__copy">
              <span className="package-custom__eyebrow">04 / CUSTOMISED PACKAGE</span>
              <h3>NEED A CUSTOM SCOPE?</h3>
              <p>
                {region === "global"
                  ? "Tailored website development, custom content requirements, advanced AI integrations, and bespoke digital solutions."
                  : "Mix and match extra website pages, Reels volume, SEO, ad management, or custom integrations tailored to your business requirements."}
              </p>
            </div>
            <MagneticWrap strength={0.22}>
              <a
                className="button button--black package-custom__cta"
                href={`https://wa.me/919150890205?text=Hi%20${encodeURIComponent(brandLabel)}%20by%20BUILDICY%2C%20I%27d%20like%20a%20customised%20package%20quote.`}
                target="_blank"
                rel="noreferrer"
                data-cursor="CHAT"
              >
                DISCUSS REQUIREMENTS <ArrowUpRight size={17} />
              </a>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </main>
  );
}
