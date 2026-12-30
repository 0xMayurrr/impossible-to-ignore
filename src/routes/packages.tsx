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
import { ORUBOX_PACKAGES } from "../lib/orubox-data";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "ORU BOX Packages — Digital Growth Subscription Plans for India | BUILDICY" },
      {
        name: "description",
        content:
          "Compare ORU BOX digital growth subscription packages for Indian businesses: Digital Foundation (Starter), Digital Growth (Recommended), and Digital Scale (Pro) with clear one-time setup and monthly INR pricing.",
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
  global: [
    {
      number: "01",
      name: "Starter",
      tagline: "Dedicated foundation & monthly social upkeep for growing international businesses.",
      setupFee: "$399",
      monthlyFee: "$149",
      christmasOffer: "+1 Free Reel Boost & Priority Setup",
      featured: false,
      setup: [
        "5-page business website",
        "Website setup and launch",
        "Basic SEO",
      ],
      monthly: [
        "4 Reels per month",
        "Social media management (up to 2 platforms)",
        "Basic SEO upkeep",
      ],
      quoteUrl:
        "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Starter%20package%20(%24399%20setup%20%2B%20%24149%2Fmo).",
    },
    {
      number: "02",
      name: "Growth",
      tagline: "Our flagship monthly partnership — website, Reels, SEO & lead capture managed as one.",
      setupFee: "$699",
      monthlyFee: "$199",
      christmasOffer: "+2 Free Reel Boosts & 7-Day Priority Launch",
      featured: true,
      badge: "FLAGSHIP",
      setup: [
        "8-page business website",
        "WhatsApp chatbot",
        "Basic lead capture",
        "Standard SEO",
      ],
      monthly: [
        "8 Reels per month",
        "Social media management (up to 3 platforms)",
        "Standard SEO & chatbot upkeep",
      ],
      quoteUrl:
        "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Growth%20package%20(%24699%20setup%20%2B%20%24199%2Fmo).",
    },
    {
      number: "03",
      name: "Pro",
      tagline: "Full outsourced digital partnership with web, content, SEO & agreed automation workflows.",
      setupFee: "$1,999",
      monthlyFee: "$299",
      christmasOffer: "Free Ad Creative Kit & 7-Day Priority Launch",
      featured: false,
      setup: [
        "12+ page business website",
        "AI chatbot",
        "Agreed automation workflows",
        "Advanced SEO",
      ],
      monthly: [
        "12 Reels per month",
        "Social media management (up to 4 platforms)",
        "Advanced SEO & automation upkeep",
      ],
      quoteUrl:
        "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Pro%20package%20(%241%2C999%20setup%20%2B%20%24299%2Fmo).",
    },
  ],
};

function PackagesPage() {
  const [region, setRegion] = useMarketRegion();
  const brandLabel = region === "global" ? "ONEBOX" : "ORU BOX";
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

          {region === "in" && <OruboxScopeStrip />}
          {region === "in" && <OruboxPackageComparison />}

          <div className="package-custom" data-reveal="scale">
            <div className="package-custom__copy">
              <span className="package-custom__eyebrow">04 / {region === "global" ? "CUSTOM — CUSTOM PRICING" : "CUSTOMISED PACKAGE"}</span>
              <h3>{region === "global" ? "BESPOKE DIGITAL SOLUTIONS?" : "NEED A CUSTOM SCOPE?"}</h3>
              <p>
                {region === "global"
                  ? "Tailored website development, custom content requirements, advanced AI integrations, special automation requirements & bespoke digital solutions."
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
                {region === "global" ? "GET CUSTOM QUOTE" : "DISCUSS REQUIREMENTS"} <ArrowUpRight size={17} />
              </a>
            </MagneticWrap>
          </div>

          {region === "global" && (
            <div className="packages-policy-strip">
              <span><strong>Setup fee:</strong> Paid once</span>
              <span><strong>Monthly fee:</strong> Recurring</span>
              <span><strong>Reels:</strong> Edited using client-provided footage</span>
              <span><strong>Local videography:</strong> Separately charged</span>
              <span><strong>Ad budget &amp; third-party tools/APIs:</strong> Paid separately by client</span>
              <span><strong>Extra development:</strong> Custom quotation</span>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
