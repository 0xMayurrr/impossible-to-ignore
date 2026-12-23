import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Phone } from "lucide-react";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Packages — ORU BOX by BUILDICY" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: PackagesPage,
});

const CLIENT_PACKAGES = [
  {
    number: "01",
    name: "Starter",
    tagline: "Essential web & social launch for growing businesses.",
    setupFee: "₹17,999",
    monthlyFee: "₹8,999",
    christmasOffer: "+1 Free Reel Views Boost & Priority Setup",
    featured: false,
    setup: [
      "5-page custom website",
      "Domain + hosting (Year 1 included)",
      "FAQ chatbot setup",
      "Basic Google Business Profile + social setup",
      "Basic SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "4 Reels / month (shoot, edit, post)",
      "1 Free Reel Views Boost",
      "Basic local SEO",
      "Posting & page management",
      "Basic chatbot maintenance",
      "1 website edit / month",
    ],
    quoteUrl:
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Starter%20package%20(%E2%82%B917%2C999%20setup%20%2B%20%E2%82%B98%2C999%2Fmo).",
  },
  {
    number: "02",
    name: "Growth",
    tagline: "Our recommended full-stack web, reels & ads growth engine.",
    setupFee: "₹23,999",
    monthlyFee: "₹11,999",
    christmasOffer: "+2 Free Reel Boosts & 7-Day Priority Launch",
    featured: true,
    badge: "MOST POPULAR",
    setup: [
      "8-page custom website",
      "Domain + hosting (Year 1 included)",
      "WhatsApp chatbot setup",
      "Full Google Business Profile + social setup",
      "Standard SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "8 Reels / month (shoot, edit, post)",
      "Boosting / ads management included",
      "Local SEO + 2 blogs / month",
      "Posting & page management",
      "Standard chatbot maintenance",
      "2 website edits / month",
    ],
    quoteUrl:
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Growth%20package%20(%E2%82%B923%2C999%20setup%20%2B%20%E2%82%B911%2C999%2Fmo).",
  },
  {
    number: "03",
    name: "Pro",
    tagline: "Maximum scale, branding kit & aggressive content output.",
    setupFee: "₹27,999",
    monthlyFee: "₹13,999",
    christmasOffer: "Free Ad Creative Kit & 7-Day Priority Launch",
    featured: false,
    setup: [
      "12+ page custom website",
      "Domain + hosting (Year 1 included)",
      "WhatsApp bot + lead capture setup",
      "Full Google Business Profile + social + branding kit",
      "Advanced SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "12 Reels / month (shoot, edit, post)",
      "Boosting / ads management + monthly report",
      "Full SEO + 4 blogs / month",
      "Posting & page management",
      "Advanced chatbot maintenance",
      "4 website edits / month",
    ],
    quoteUrl:
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Pro%20package%20(%E2%82%B927%2C999%20setup%20%2B%20%E2%82%B913%2C999%2Fmo).",
  },
] as const;

function PackagesPage() {
  return (
    <main className="page-shell" style={{ background: "var(--paper)" }}>
      <header
        style={{
          borderBottom: "1px solid var(--line-ink)",
          padding: "18px 4.5vw",
          background: "var(--paper)",
        }}
      >
        <div
          style={{
            maxWidth: 1500,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="/"
            className="brand-lockup"
            aria-label="ORU BOX by BUILDICY home"
          >
            <img src="/images/oru-box-icon.png" alt="ORU BOX logo" className="brand-lockup__icon" />
            <div className="brand-lockup__text">
              <img src="/images/oru-box-wordmark.png" alt="oru box" className="brand-lockup__wordmark" />
              <span className="brand-lockup__by">
                <span>by</span>
                <img src="/buildicy-logo.png" alt="BUILDICY" className="brand-lockup__by-logo" />
                <strong>BUILDICY</strong>
              </span>
            </div>
          </a>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <a
              href="tel:+919150890205"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
              }}
            >
              <Phone size={13} /> +91 91508 90205
            </a>
            <a href="/" className="button button--black" style={{ minHeight: 42, padding: "0 16px" }}>
              VIEW PORTFOLIO <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </header>

      <section className="packages-section" style={{ borderBottom: "none", paddingTop: "clamp(54px, 7vw, 90px)" }}>
        <div className="section-shell">
          <div className="section-heading" style={{ marginBottom: 44 }}>
            <div>
              <h2>
                GROWTH<br />
                <span>PACKAGES.</span>
              </h2>
            </div>
            <p className="section-heading__aside">
              One-time setup + monthly retainer.
              <br />
              Built to launch fast and scale cleanly.
            </p>
          </div>

          <div className="package-grid">
            {CLIENT_PACKAGES.map((pkg) => (
              <article
                className={pkg.featured ? "package-card package-card--featured package-card--festive" : "package-card package-card--festive"}
                key={pkg.name}
              >
                <img
                  src="/images/santa-hat.png"
                  alt=""
                  aria-hidden="true"
                  className="package-santa-hat"
                />
                {pkg.featured && (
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
                    <span>{pkg.number} / PACKAGE</span>
                    {"badge" in pkg && pkg.badge && <span className="package-badge">{pkg.badge}</span>}
                  </div>
                  <h3>{pkg.name}</h3>
                  <p className="package-card__tagline">{pkg.tagline}</p>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                      marginTop: 18,
                      paddingTop: 16,
                      borderTop: pkg.featured
                        ? "1px solid oklch(1 0 0 / 16%)"
                        : "1px solid var(--line-ink)",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: "block",
                          fontSize: 9,
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          opacity: 0.65,
                        }}
                      >
                        SETUP FEE
                      </span>
                      <strong
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: 32,
                          fontWeight: 900,
                          lineHeight: 1.05,
                        }}
                      >
                        {pkg.setupFee}
                      </strong>
                    </div>
                    <div>
                      <span
                        style={{
                          display: "block",
                          fontSize: 9,
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          opacity: 0.65,
                        }}
                      >
                        MONTHLY RETAINER
                      </span>
                      <strong
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: 32,
                          fontWeight: 900,
                          lineHeight: 1.05,
                          color: pkg.featured ? "var(--hot-pink)" : "inherit",
                        }}
                      >
                        {pkg.monthlyFee}
                        <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.7 }}>/mo</span>
                      </strong>
                    </div>
                  </div>
                  <div className="package-xmas-offer">
                    <span>CHRISTMAS OFFER</span>
                    <strong>{pkg.christmasOffer}</strong>
                  </div>
                </div>

                <div className="package-card__group">
                  <h4>SETUP &amp; LAUNCH</h4>
                  <ul>
                    {pkg.setup.map((item) => (
                      <li key={item}>
                        <Check size={14} strokeWidth={2.5} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="package-xmas-offer">
                    <span>CHRISTMAS OFFER</span>
                    <strong>{pkg.christmasOffer}</strong>
                  </div>
                </div>

                <div className="package-card__group">
                  <h4>MONTHLY RETAINER</h4>
                  <ul>
                    {pkg.monthly.map((item) => (
                      <li key={item}>
                        <Check size={14} strokeWidth={2.5} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="package-card__foot">
                  <a
                    className={pkg.featured ? "button button--pink package-cta" : "button button--black package-cta"}
                    href={pkg.quoteUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    CHOOSE {pkg.name.toUpperCase()} <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="package-custom">
            <div className="package-custom__copy">
              <span className="package-custom__eyebrow">04 / CUSTOMISED PACKAGE</span>
              <h3>NEED A CUSTOM SCOPE?</h3>
              <p>
                Mix and match website pages, monthly reels, Meta ads, SEO, and AI automation built
                specifically for your business goals.
              </p>
            </div>
            <a
              className="button button--black package-custom__cta"
              href="https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20customised%20package%20quote."
              target="_blank"
              rel="noreferrer"
            >
              GET CUSTOM QUOTE <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
