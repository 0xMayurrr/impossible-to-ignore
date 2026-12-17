import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Coffee,
  ExternalLink,
  Globe,
  Instagram,
  Megaphone,
  Menu,
  Play,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import kindredDropImage from "@/assets/kindred-drop.png.asset.json";
import rsTechnologiesImage from "@/assets/rs-technologies.png.asset.json";
import vibeStayImage from "@/assets/vibestayy.png.asset.json";
import kRamenImage from "@/assets/k-ramen.png.asset.json";
import ghostNoodleImage from "@/assets/ghost-noodle.png.asset.json";
import dharaniDatesImage from "@/assets/dharani-dates.png.asset.json";
import reelOneCover from "@/assets/reel-01-cover.jpg.asset.json";
import reelTwoCover from "@/assets/reel-02-cover.jpg.asset.json";
import reelThreeCover from "@/assets/reel-03-cover.jpg.asset.json";
import reelFourCover from "@/assets/reel-04-cover.jpg.asset.json";

const websites = [
  {
    number: "01",
    name: "KindredWear",
    kind: "Fashion / E-commerce",
    url: "https://kindred-drop-site.vercel.app/",
    image: kindredDropImage.url,
    alt: "KindredWear online store, captured from the live website",
    color: "peach",
  },
  {
    number: "02",
    name: "RS Technologies",
    kind: "Confectionery / Manufacturing",
    url: "https://rstechnologies.vercel.app/",
    image: rsTechnologiesImage.url,
    alt: "RS Technologies website for premium confectionery manufacturing",
    color: "blue",
  },
  {
    number: "03",
    name: "VibeStay",
    kind: "Travel / Hospitality",
    url: "https://vibestayy.netlify.app/",
    image: vibeStayImage.url,
    alt: "VibeStay live travel and hospitality website",
    color: "green",
  },
  {
    number: "04",
    name: "K Ramen",
    kind: "Food / Hospitality",
    url: "https://k-ramen.vercel.app/",
    image: kRamenImage.url,
    alt: "K Ramen live restaurant website featuring a bowl of ramen",
    color: "red",
  },
  {
    number: "05",
    name: "Ghost Noodle",
    kind: "Food / Nightlife",
    url: "https://ghost-noodle-nightlife.vercel.app/",
    image: ghostNoodleImage.url,
    alt: "Ghost Noodle live late-night ramen website",
    color: "lilac",
  },
  {
    number: "06",
    name: "Dharani Dates",
    kind: "Food / E-commerce",
    url: "https://dharani-dates.vercel.app/",
    image: dharaniDatesImage.url,
    alt: "Dharani Dates and Dry Fruits live online store",
    color: "cream",
  },
] as const;

const reels = [
  {
    id: "Dc7ojqTTwpo",
    creator: "Lotus Grand Projects",
    title: "Building Trust. Delivering Excellence.",
    category: "Construction",
    cover: reelOneCover.url,
  },
  {
    id: "DckPcgsPGfm",
    creator: "Brindhavan Vidyalaya",
    title: "Bringing traditions to life",
    category: "Onam celebration",
    cover: reelTwoCover.url,
  },
  {
    id: "DOlUswcAa6B",
    creator: "Famewalk Modeling",
    title: "First ever Modeling Workshop",
    category: "Fashion workshop",
    cover: reelThreeCover.url,
  },
  {
    id: "DcBlCVWve80",
    creator: "Brindhavan Vidyalaya",
    title: "Discipline in every move",
    category: "Martial arts",
    cover: reelFourCover.url,
  },
] as const;

const services = [
  {
    number: "01",
    icon: Megaphone,
    title: "Digital\nMarketing",
    details: "Meta Ads, social media, Reels and creative campaigns that give the scroll a reason to stop.",
    chips: ["META ADS", "SOCIAL", "REELS"],
    className: "service-card--yellow",
  },
  {
    number: "02",
    icon: Globe,
    title: "Web\nDevelopment",
    details: "Business websites and e-commerce experiences designed to make the next click feel obvious.",
    chips: ["WEBSITES", "E-COMMERCE", "DESIGN"],
    className: "service-card--pink",
  },
  {
    number: "03",
    icon: Bot,
    title: "AI &\nAutomation",
    details: "AI agents and intelligent business workflows that take repetitive work off your plate.",
    chips: ["AI AGENTS", "WORKFLOWS", "AUTOMATION"],
    className: "service-card--paper",
  },
] as const;

const profiles = [
  {
    name: "Explore With Epaphra",
    search: "Explore With Epaphra",
    index: "01",
  },
  {
    name: "ChicLove Fashion",
    search: "ChicLove Fashion",
    index: "02",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BUILDICY — Creative Digital Marketing & Technology" },
      {
        name: "description",
        content:
          "BUILDICY makes businesses impossible to ignore with digital marketing, standout websites, and intelligent automation.",
      },
      {
        property: "og:title",
        content: "BUILDICY — Make your business impossible to ignore",
      },
      {
        property: "og:description",
        content:
          "Creative digital marketing, web development, and AI automation for businesses ready to stand out.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [playingReel, setPlayingReel] = useState<string | null>(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <a className="wordmark" href="#top" aria-label="BUILDICY, back to top">
            <span className="wordmark__bolt"><Zap size={24} strokeWidth={3} fill="currentColor" /></span>
            <span>BUILDICY<span className="wordmark__period">.</span></span>
          </a>

          <nav
            className={menuOpen ? "site-nav site-nav--open" : "site-nav"}
            id="site-navigation"
            aria-label="Main navigation"
          >
            <a href="#services" onClick={closeMenu}>SERVICES</a>
            <a href="#work" onClick={closeMenu}>WORK</a>
            <a href="#reels" onClick={closeMenu}>REELS</a>
            <a href="#about" onClick={closeMenu}>ABOUT</a>
            <a className="nav-cta" href="#final-cta" onClick={closeMenu}>
              LET&apos;S GET LOUD <ArrowUpRight size={17} />
            </a>
          </nav>

          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-copy-block">
            <p className="eyebrow hero-eyebrow"><span className="eyebrow__dot" /> CREATIVE DIGITAL MARKETING × TECHNOLOGY</p>
            <h1 className="hero-title" id="hero-title">
              <span>WE MAKE</span>
              <span>BUSINESSES</span>
              <span className="hero-title__pink">IMPOSSIBLE</span>
              <span>TO IGNORE<span className="hero-title__dot">.</span></span>
            </h1>
            <div className="hero-bottomline">
              <a className="button button--black" href="#work">
                SEE WHAT WE MAKE <ArrowRight size={18} />
              </a>
              <p>BIG IDEAS FOR THE<br />VERY REAL WORLD.</p>
            </div>
          </div>

          <div className="hero-art" aria-label="A collage of recent live website projects">
            <div className="hero-paper-card hero-paper-card--back">
              <img src={kindredDropImage.url} alt="KindredWear website, one of BUILDICY’s live projects" loading="eager" />
              <span className="browser-caption">FRESH ON THE WEB ↗</span>
            </div>
            <div className="hero-paper-card hero-paper-card--front">
              <div className="browser-bar">
                <span className="browser-dots"><i /><i /><i /></span>
                <span>k-ramen.vercel.app</span>
                <ArrowUpRight size={14} />
              </div>
              <img
                src={kRamenImage.url}
                alt="K Ramen restaurant website preview"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="hero-scribble hero-scribble--star" aria-hidden="true">✳</div>
            <div className="hero-scribble hero-scribble--spark" aria-hidden="true"><Sparkles size={34} /></div>
            <div className="hero-sticker">
              <Coffee size={29} strokeWidth={2.2} />
              <strong>30+</strong>
              <span>CAFÉ<br />BUSINESSES</span>
            </div>
            <div className="hero-note"><Zap size={15} fill="currentColor" /> SITE, SOCIAL, STRATEGY</div>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to learn more">
          <span>SCROLL FOR THE GOOD STUFF</span><ArrowDown size={16} />
        </a>
        <span className="hero-index">INDEPENDENT THINKING. BUILDICY ENERGY.</span>
      </section>

      <div className="ticker" aria-label="What BUILDICY does">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <div className="ticker__group" aria-hidden={copy === 1 ? "true" : undefined} key={copy}>
              <span>MAKE SOME NOISE</span><Zap size={20} fill="currentColor" />
              <span>BUILD THE THING</span><Sparkles size={19} />
              <span>GROW WITH INTENT</span><Zap size={20} fill="currentColor" />
              <span>DON&apos;T BLEND IN</span><Sparkles size={19} />
            </div>
          ))}
        </div>
      </div>

      <section className="intro-section" id="about">
        <div className="section-shell intro-grid">
          <p className="eyebrow intro-label"><span className="eyebrow__dot" /> GOOD WORK SHOULD BE HARD TO MISS</p>
          <div className="intro-main">
            <h2>Small scroll.<br /><span>Big main-character energy.</span></h2>
            <div className="intro-detail">
              <p>We bring sharp creative, digital craft and a healthy dislike of “just another” to the brands we build with.</p>
              <a className="text-link" href="#services">MEET YOUR NEW CREATIVE TEAM <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-shell">
          <div className="section-heading section-heading--light">
            <div>
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> SERVICES, WITH A POINT OF VIEW</p>
              <h2>THE RIGHT KIND<br />OF <span>EXTRA.</span></h2>
            </div>
            <p className="section-heading__aside">A bit of strategy.<br />A lot of intention.<br />No copy-paste.</p>
          </div>

          <div className="service-grid">
            {services.map(({ number, icon: Icon, title, details, chips, className }) => (
              <article className={`service-card ${className}`} key={number}>
                <div className="service-card__topline"><span>{number} / WHAT WE DO</span><Icon size={28} strokeWidth={1.8} /></div>
                <h3>{title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                <p>{details}</p>
                <div className="service-card__chips">
                  {chips.map((chip) => <span key={chip}>{chip}</span>)}
                </div>
                <div className="service-card__arrow" aria-hidden="true"><ArrowUpRight size={21} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-shell">
          <div className="section-heading work-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow__dot" /> A FEW THINGS WE PUT OUT INTO THE WORLD</p>
              <h2>OPEN TABS.<br /><span>REAL WORK.</span></h2>
            </div>
            <p className="section-heading__aside">Six live sites.<br />Go on, have a look.</p>
          </div>

          <div className="website-grid">
            {websites.map((site) => (
              <article className="website-card" key={site.number}>
                <a className={`website-preview website-preview--${site.color}`} href={site.url} target="_blank" rel="noreferrer" aria-label={`Open ${site.name} website`}>
                  <img src={site.image} alt={site.alt} loading="lazy" />
                  <span className="website-preview__corner">BUILDICY / {site.number}</span>
                  <span className="website-preview__open"><ExternalLink size={20} /></span>
                </a>
                <div className="website-card__caption">
                  <div className="website-card__title-row">
                    <span className="website-card__number">{site.number}</span>
                    <h3>{site.name}</h3>
                  </div>
                  <span className="website-card__kind">{site.kind}</span>
                  <a className="live-link" href={site.url} target="_blank" rel="noreferrer">
                    LIVE WEBSITE <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="work-footnote">ACTUAL SITES. OPEN THE PREVIEW TO STEP INSIDE ↗</p>
        </div>
      </section>

      <section className="cafe-section">
        <div className="section-shell cafe-layout">
          <div className="cafe-art" aria-hidden="true">
            <div className="cafe-ring cafe-ring--outer" />
            <div className="cafe-ring cafe-ring--inner" />
            <div className="cafe-stamp"><Coffee size={61} strokeWidth={1.4} /><span>BREWED<br />WITH INTENT</span></div>
            <span className="cafe-star cafe-star--one">✳</span>
            <span className="cafe-star cafe-star--two">✳</span>
            <span className="cafe-tape">NO COOKIE-CUTTERS</span>
          </div>
          <div className="cafe-copy">
            <p className="eyebrow"><span className="eyebrow__dot" /> HOSPITALITY HAS OUR HEART</p>
            <h2>CAFÉ CULTURE.<br /><span>BUILT TO GROW.</span></h2>
            <p className="cafe-copy__body">We’ve worked with 30+ café businesses—helping good places find their people, show up with personality and make every first impression count.</p>
            <div className="cafe-stat"><strong>30<span>+</span></strong><span>CAFÉ BUSINESSES<br />AND COUNTING</span></div>
          </div>
        </div>
      </section>

      <section className="reels-section" id="reels">
        <div className="section-shell">
          <div className="section-heading reels-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--ink" /> SCROLL-STOPPERS, IN THEIR NATURAL HABITAT</p>
              <h2>HIT PLAY.<br /><span>FEEL THE FEED.</span></h2>
            </div>
            <p className="section-heading__aside">Four real Instagram Reels.<br />Tap a cover to play.</p>
          </div>

          <div className="reel-grid">
            {reels.map((reel, index) => {
              const isPlaying = playingReel === reel.id;
              return (
                <article className={`reel-card reel-card--${index + 1}`} key={reel.id}>
                  <div className="reel-card__visual">
                    {isPlaying ? (
                      <iframe
                        title={`${reel.title} — Instagram Reel`}
                        src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                        allow="autoplay; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <img src={reel.cover} alt={`${reel.creator} Instagram Reel cover`} loading="lazy" />
                        <button className="reel-play" type="button" onClick={() => setPlayingReel(reel.id)} aria-label={`Play Instagram Reel: ${reel.title}`}>
                          <span><Play size={22} fill="currentColor" /></span>
                        </button>
                        <span className="reel-mark"><Instagram size={15} /> REAL REEL</span>
                      </>
                    )}
                  </div>
                  <div className="reel-card__caption">
                    <p className="reel-card__creator">{reel.creator}<span>{reel.category}</span></p>
                    <h3>{reel.title}</h3>
                    <a href={`https://www.instagram.com/reel/${reel.id}/`} target="_blank" rel="noreferrer" aria-label={`Open ${reel.title} on Instagram`}>
                      OPEN ON INSTAGRAM <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="profile-row">
            <div className="profile-row__intro">
              <span>FEATURED ON THE FEED</span>
              <p>GOOD PEOPLE.<br />GOOD STORIES.</p>
            </div>
            {profiles.map((profile) => (
              <a
                className="profile-card"
                href={`https://www.instagram.com/explore/search/keyword/?q=${encodeURIComponent(profile.search)}`}
                target="_blank"
                rel="noreferrer"
                key={profile.name}
              >
                <span className="profile-card__number">{profile.index}</span>
                <span className="profile-card__name">{profile.name}</span>
                <span className="profile-card__link">SEARCH INSTAGRAM <ArrowUpRight size={15} /></span>
              </a>
            ))}
          </div>
          <p className="profile-note">Profile names are shown as supplied; the buttons open Instagram search while direct profile links are being confirmed.</p>
        </div>
      </section>

      <section className="final-cta" id="final-cta">
        <div className="final-cta__inner">
          <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> THIS IS YOUR SIGN</p>
          <h2>LET&apos;S MAKE<br />SOMETHING <span>IMPOSSIBLE</span><br />TO IGNORE<span className="final-cta__period">.</span></h2>
          <div className="final-cta__bottom">
            <p>CREATIVE THAT<br />GETS A REACTION.</p>
            <a className="button button--pink" href="#work">TAKE ANOTHER LOOK <ArrowRight size={18} /></a>
          </div>
          <span className="final-spark final-spark--one" aria-hidden="true">✳</span>
          <span className="final-spark final-spark--two" aria-hidden="true">✴</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#top" aria-label="BUILDICY, back to top">
          <span className="wordmark__bolt"><Zap size={22} strokeWidth={3} fill="currentColor" /></span>
          <span>BUILDICY<span className="wordmark__period">.</span></span>
        </a>
        <p>CREATIVE DIGITAL MARKETING × TECHNOLOGY</p>
        <a className="footer-up" href="#top">BACK TO THE TOP <ArrowUpRight size={16} /></a>
      </footer>
    </main>
  );
}
