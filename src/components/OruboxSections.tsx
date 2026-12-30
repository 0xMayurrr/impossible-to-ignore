import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Instagram,
  Layers,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  ONEBOX_GLOBAL_COMPARISON_ROWS,
  ONEBOX_GLOBAL_SCOPE_NOTES,
  ORUBOX_COMPARISON_ROWS,
  ORUBOX_DIFFERENTIATION_ROWS,
  ORUBOX_REPORTING_METRICS,
  ORUBOX_SCOPE_NOTES,
} from "../lib/orubox-data";
import type { MarketRegion } from "../lib/region";

const METRIC_ICONS = [
  Users,
  MessageCircle,
  MousePointerClick,
  Instagram,
  TrendingUp,
  Target,
] as const;

/** Minimal visual workflow showing how the three ONEBOX solutions connect. */
export function OruboxSystemConnector() {
  return (
    <div className="orubox-flow" data-reveal="scale" aria-label="How Foundation, Presence and Conversion work together">
      <div className="orubox-flow__step">
        <span className="orubox-flow__icon" aria-hidden="true">
          <Layers size={16} strokeWidth={2.2} />
        </span>
        <div>
          <span className="orubox-flow__num">01</span>
          <strong>Foundation</strong>
          <small>Website · SEO · Brand</small>
        </div>
      </div>

      <span className="orubox-flow__arrow" aria-hidden="true">
        <ArrowRight size={18} />
      </span>

      <div className="orubox-flow__step">
        <span className="orubox-flow__icon" aria-hidden="true">
          <Megaphone size={16} strokeWidth={2.2} />
        </span>
        <div>
          <span className="orubox-flow__num">02</span>
          <strong>Presence</strong>
          <small>Reels · Social · Content</small>
        </div>
      </div>

      <span className="orubox-flow__arrow" aria-hidden="true">
        <ArrowRight size={18} />
      </span>

      <div className="orubox-flow__step">
        <span className="orubox-flow__icon" aria-hidden="true">
          <MessageCircle size={16} strokeWidth={2.2} />
        </span>
        <div>
          <span className="orubox-flow__num">03</span>
          <strong>Conversion</strong>
          <small>WhatsApp · Leads · Growth</small>
        </div>
      </div>

      <span className="orubox-flow__arrow" aria-hidden="true">
        <ArrowRight size={18} />
      </span>

      <div className="orubox-flow__step orubox-flow__step--result">
        <span className="orubox-flow__icon" aria-hidden="true">
          <TrendingUp size={16} strokeWidth={2.4} />
        </span>
        <div>
          <span className="orubox-flow__num">04</span>
          <strong>Growth</strong>
          <small>One Team · One Plan</small>
        </div>
      </div>
    </div>
  );
}

export function OruboxScopeStrip({ region = "in" }: { region?: MarketRegion }) {
  const notes = region === "global" ? ONEBOX_GLOBAL_SCOPE_NOTES : ORUBOX_SCOPE_NOTES;
  return (
    <div className="orubox-scope-strip" data-reveal>
      <div className="orubox-scope-strip__grid">
        {notes.map((note) => (
          <div className="orubox-scope-strip__item" key={note.label}>
            <strong>{note.label}</strong>
            <p>{note.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OruboxPackageComparison({ region = "in" }: { region?: MarketRegion }) {
  const isGlobal = region === "global";
  const rows = isGlobal ? ONEBOX_GLOBAL_COMPARISON_ROWS : ORUBOX_COMPARISON_ROWS;
  return (
    <div className="orubox-compare" data-reveal id="compare">
      <div className="orubox-compare__head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow__dot eyebrow__dot--pink" /> SIDE-BY-SIDE COMPARISON
          </p>
          <h3>
            COMPARE <span>ONEBOX</span> TIERS.
          </h3>
        </div>
        <p className="orubox-compare__note">
          {isGlobal
            ? "*Reels are edited using client-provided footage. Local videography and direct Meta ad spend (budget set by you) are separate."
            : "*You set your ad budget and pay Meta directly — our team runs and manages the Meta Ads campaigns."}
        </p>
      </div>

      <div className="orubox-compare__scroll">
        <table className="orubox-compare__table">
          <thead>
            <tr>
              <th scope="col">Deliverable</th>
              <th scope="col">
                Starter
                <span className="orubox-compare__sub">Digital Foundation</span>
              </th>
              <th scope="col" className="orubox-compare__featured">
                Growth
                <span className="orubox-compare__sub">
                  {isGlobal ? "Digital Growth · Flagship" : "Digital Growth · Recommended"}
                </span>
              </th>
              <th scope="col">
                Pro
                <span className="orubox-compare__sub">Digital Scale</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.feature}>
                <th scope="row">{row.feature}</th>
                <td>{row.starter}</td>
                <td className="orubox-compare__featured">{row.growth}</td>
                <td>{row.pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function OruboxDifferentiationSection() {
  return (
    <section
      className="orubox-diff"
      id="why-orubox"
      aria-labelledby="diff-heading"
    >
      <div className="section-shell">
        <div className="section-heading section-heading--light orubox-diff__head">
          <div data-reveal="left">
            <p className="eyebrow">
              <span className="eyebrow__dot eyebrow__dot--pink" /> ONE INTEGRATED TEAM
            </p>
            <h2 id="diff-heading">
              ONE TEAM.<br />
              <span>NOT FIVE VENDORS.</span>
            </h2>
          </div>
          <p className="section-heading__aside" data-reveal="right">
            Your outsourced digital department<br />
            under one predictable subscription.
          </p>
        </div>

        <div className="orubox-diff__table-wrap" data-reveal="scale">
          <table className="orubox-diff__table">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Separate Freelancers</th>
                <th scope="col" className="orubox-diff__brand-col">ONEBOX Team</th>
              </tr>
            </thead>
            <tbody>
              {ORUBOX_DIFFERENTIATION_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <th scope="row">{row.dimension}</th>
                  <td className="orubox-diff__old-cell">
                    <span>
                      <X size={14} strokeWidth={2.4} aria-hidden="true" />
                      {row.freelancers}
                    </span>
                  </td>
                  <td className="orubox-diff__new-cell">
                    <span>
                      <Check size={14} strokeWidth={2.8} aria-hidden="true" />
                      {row.orubox}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Minimalist horizontal strip for monthly performance tracking. */
export function OruboxReportingSection({ region = "in" }: { region?: MarketRegion }) {
  return (
    <section
      className="orubox-reporting"
      id="reporting"
      aria-labelledby="reporting-heading"
    >
      <div className="section-shell">
        <div className="orubox-reporting__bar" data-reveal>
          <div className="orubox-reporting__title">
            <p className="eyebrow">
              <span className="eyebrow__dot eyebrow__dot--pink" /> PERFORMANCE REPORTING
            </p>
            <h2 id="reporting-heading">
              MEASURED. <span>NOT GUESSED.</span>
            </h2>
          </div>

          <div className="orubox-reporting__metrics" role="list">
            {ORUBOX_REPORTING_METRICS.map((metric, idx) => {
              const Icon = METRIC_ICONS[idx] ?? BarChart3;
              return (
                <div className="orubox-metric-pill" role="listitem" key={metric.label}>
                  <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
                  <span>{metric.label}</span>
                </div>
              );
            })}
          </div>

          <div className="orubox-reporting__foot">
            <span>
              {region === "global"
                ? "Metric availability depends on active channels, connected analytics, and agreed campaign scope."
                : <>Consolidated monthly report included with <strong>Pro</strong>. Metrics depend on active channels &amp; connected analytics.</>}
            </span>
            <a href="#packages" className="orubox-inline-link">
              View Plans <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
