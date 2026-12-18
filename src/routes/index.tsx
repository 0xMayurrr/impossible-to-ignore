import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getAdminProjects, getAdminReels } from "../lib/admin-store";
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
  Phone,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
const kindredDropImage = { url: "/images/kindred-drop.png" };
const rsTechnologiesImage = { url: "/images/rs-technologies.png" };
const vibeStayImage = { url: "/images/vibestayy.png" };
const kRamenImage = { url: "/images/k-ramen.png" };
const ghostNoodleImage = { url: "/images/ghost-noodle.png" };
const dharaniDatesImage = { url: "/images/dharani-dates.png" };
const reelOneCover = { url: "/images/reel-01-cover.jpg" };
const reelTwoCover = { url: "/images/reel-02-cover.jpg" };
const reelThreeCover = { url: "/images/reel-03-cover.jpg" };
const reelFiveCover = { url: "/images/reel-05-cover.jpg" };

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
    video: "/videos/reel-01.mp4",
  },
  {
    id: "DckPcgsPGfm",
    creator: "Brindhavan Vidyalaya",
    title: "Bringing traditions to life",
    category: "Onam celebration",
    cover: reelTwoCover.url,
    video: "/videos/reel-02.mp4",
  },
  {
    id: "DOlUswcAa6B",
    creator: "Famewalk Modeling",
    title: "First ever Modeling Workshop",
    category: "Fashion workshop",
    cover: reelThreeCover.url,
    video: "/videos/reel-03.mp4",
  },
  {
    id: "Dg2GA1QKtu5",
    creator: "ChicLove Fashion",
    title: "Style that turns every rack",
    category: "Fashion boutique",
    cover: reelFiveCover.url,
    video: "/videos/reel-05.mp4",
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
    name: "ChicLove Fashion",
    handle: "@chiclovefashion_official__clf",
    url: "https://www.instagram.com/chiclovefashion_official__clf/",
    index: "01",
  },
  {
    name: "Lotus Grand Projects",
    handle: "@lotusgrandprojects",
    url: "https://www.instagram.com/lotusgrandprojects/",
    index: "02",
  },
  {
    name: "Brindhavan Vidyalaya",
    handle: "@brindhavan_vidhyalaya",
    url: "https://www.instagram.com/brindhavan_vidhyalaya/",
    index: "03",
  },
  {
    name: "Famewalk Modeling",
    handle: "@ajmall_official",
    url: "https://www.instagram.com/ajmall_official/",
    index: "04",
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
  const [unmutedReel, setUnmutedReel] = useState<string | null>(null);
  const reelsSectionRef = useRef<HTMLElement | null>(null);
  const [adminProjects, setAdminProjects] = useState<Awaited<ReturnType<typeof getAdminProjects>>>([]);
  const [adminReels, setAdminReels] = useState<Awaited<ReturnType<typeof getAdminReels>>>([]);

  useEffect(() => {
    getAdminProjects().then(setAdminProjects);
    getAdminReels().then(setAdminReels);
  }, []);

  const allWebsites = [
    ...websites.map((s) => ({ ...s })),
    ...adminProjects.map((p) => ({ number: p.number, name: p.name, kind: p.kind, url: p.url, image: p.image, color: p.color, alt: p.name })),
  ];

  const allReels = [
    ...reels.map((r) => ({ ...r })),
    ...adminReels.map((r) => ({ id: r.id, creator: r.creator, title: r.title, category: r.category, cover: r.cover, video: r.video })),
  ];

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed="true"])');
    if (!targets.length) return;

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 60px 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [adminProjects, adminReels]);

  useEffect(() => {
    const section = reelsSectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const videos = section.querySelectorAll<HTMLVideoElement>("video[data-reel-video]");
    if (!videos.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.45 },
    );

    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [adminReels]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <a className="wordmark" href="#top" aria-label="BUILDICY, back to top">
            <img src="/buildicy-logo.png" alt="BUILDICY logo" className="wordmark__logo" />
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
        <div className="hero-center">
          <div className="hero-copy-block">
            <h1 className="hero-title" id="hero-title">
              WE MAKE BUSINESSES{" "}
              <span className="hero-title__pink">IMPOSSIBLE</span>{" "}
              TO IGNORE<span className="hero-title__dot">.</span>
            </h1>
            <p className="hero-sub">
              Websites, social reels, and brand systems built for businesses that refuse to blend in.
            </p>
            <div className="hero-bottomline">
              <a className="button button--black" href="#work">
                SEE WHAT WE MAKE <ArrowRight size={18} />
              </a>
              <a className="hero-secondary-btn" href="#final-cta">
                START A PROJECT <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-pillars" aria-label="Core studio capabilities">
            <a className="hero-pillar" href="#services">
              <div className="hero-pillar__top">
                <span>01 / WEB &amp; TECH</span>
                <ArrowUpRight size={15} />
              </div>
              <strong>Websites &amp; Custom Builds</strong>
              <p>Fast, high-converting digital storefronts &amp; web experiences.</p>
            </a>
            <a className="hero-pillar" href="#reels">
              <div className="hero-pillar__top">
                <span>02 / SOCIAL &amp; REELS</span>
                <ArrowUpRight size={15} />
              </div>
              <strong>Reels &amp; Page Growth</strong>
              <p>Short-form storytelling that turns scrollers into regulars.</p>
            </a>
            <a className="hero-pillar" href="#about">
              <div className="hero-pillar__top">
                <span>03 / BRAND SYSTEMS</span>
                <ArrowUpRight size={15} />
              </div>
              <strong>Identity &amp; Strategy</strong>
              <p>Sharp positioning and visual systems built to stand out.</p>
            </a>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to learn more">
          <span>SCROLL FOR THE GOOD STUFF</span><ArrowDown size={16} />
        </a>
        <span className="hero-index">INDEPENDENT THINKING. BUILDICY ENERGY.</span>
      </section>

      <div className="ticker" aria-label="Client work focus">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <div className="ticker__group" aria-hidden={copy === 1 ? "true" : undefined} key={copy}>
              <span>SELECTED CLIENT WORK</span><span className="ticker__sep" aria-hidden="true">·</span>
              <span>WEBSITES</span><span className="ticker__sep" aria-hidden="true">·</span>
              <span>SOCIAL &amp; REELS</span><span className="ticker__sep" aria-hidden="true">·</span>
              <span>BRAND SYSTEMS</span><span className="ticker__sep" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>

      <section className="work-section" id="work">
        <div className="section-shell">
          <div className="section-heading work-heading" data-reveal>
            <div>
              <p className="eyebrow"><span className="eyebrow__dot" /> CLIENT WORK</p>
              <h2>OPEN TABS.<br /><span>REAL WORK.</span></h2>
            </div>
            <p className="section-heading__aside">Six live client sites.<br />Go on, have a look.</p>
          </div>

          <div className="website-grid">
            {allWebsites.map((site, index) => {
              const displayNumber = String(index + 1).padStart(2, "0");
              const fallbackShot = `https://s0.wp.com/mshots/v1/${encodeURIComponent(site.url)}?w=1280`;
              const imageSrc = site.image?.includes("mini.s-shot.ru") ? fallbackShot : site.image || fallbackShot;
              return (
                <article
                  className="website-card"
                  key={`${displayNumber}-${site.name}-${site.url}`}
                  data-reveal
                  data-reveal-delay={String(index % 3)}
                >
                  <a className={`website-preview website-preview--${site.color}`} href={site.url} target="_blank" rel="noreferrer" aria-label={`Open ${site.name} website`}>
                    <img
                      src={imageSrc}
                      alt={site.alt}
                      loading="lazy"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fallbackApplied) {
                          img.style.display = "none";
                          return;
                        }
                        img.dataset.fallbackApplied = "1";
                        img.src = fallbackShot;
                      }}
                    />
                    <span className="website-preview__corner">CLIENT / {displayNumber}</span>
                    <span className="website-preview__open"><ExternalLink size={20} /></span>
                  </a>
                  <div className="website-card__caption">
                    <div className="website-card__title-row">
                      <span className="website-card__number">{displayNumber}</span>
                      <h3>{site.name}</h3>
                    </div>
                    <span className="website-card__kind">{site.kind}</span>
                    <a className="live-link" href={site.url} target="_blank" rel="noreferrer">
                      LIVE WEBSITE <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="work-footnote">ACTUAL CLIENT SITES. OPEN THE PREVIEW TO STEP INSIDE ↗</p>
        </div>
      </section>

      <section className="reels-section" id="reels" ref={reelsSectionRef}>
        <div className="section-shell">
          <div className="section-heading reels-heading" data-reveal>
            <div>
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--ink" /> CLIENT SOCIAL &amp; REELS</p>
              <h2>HIT PLAY.<br /><span>FEEL THE FEED.</span></h2>
            </div>
            <p className="section-heading__aside">Four real client Reels.<br />All pages handled by us.</p>
          </div>

          <div className="reel-grid">
            {allReels.map((reel, index) => {
              const isPlaying = playingReel === reel.id;
              const isUnmuted = unmutedReel === reel.id;
              return (
                <article
                  className={`reel-card reel-card--${index + 1}`}
                  key={reel.id}
                  data-reveal
                  data-reveal-delay={String(index)}
                >
                  <div className="reel-card__visual">
                    {reel.video ? (
                      <>
                        <video
                          data-reel-video
                          src={reel.video}
                          poster={reel.cover}
                          muted={!isUnmuted}
                          loop
                          playsInline
                          preload="metadata"
                          onClick={() => setUnmutedReel(isUnmuted ? null : reel.id)}
                        />
                        <button
                          className="reel-sound"
                          type="button"
                          onClick={() => setUnmutedReel(isUnmuted ? null : reel.id)}
                          aria-label={isUnmuted ? `Mute ${reel.title}` : `Unmute ${reel.title}`}
                        >
                          {isUnmuted ? <Volume2 size={15} /> : <VolumeX size={15} />}
                        </button>
                        <span className="reel-mark"><Instagram size={15} /> REAL REEL</span>
                      </>
                    ) : isPlaying || !reel.cover ? (
                      <iframe
                        title={`${reel.title} — Instagram Reel`}
                        src={`https://www.instagram.com/p/${reel.id}/embed/captioned/`}
                        allow="autoplay; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                        scrolling="no"
                        style={{ border: 0, display: "block", width: "100%", height: "100%" }}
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

          <div className="profile-row" data-reveal>
            <div className="profile-row__intro">
              <span><Instagram size={13} /> CLIENT PAGES WE HANDLE</span>
              <p>GOOD PEOPLE.<br />GOOD STORIES.</p>
            </div>
            {profiles.map((profile) => (
              <a
                className="profile-card"
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                key={profile.name}
              >
                <div className="profile-card__top">
                  <span className="profile-card__ig-badge" aria-hidden="true">
                    <Instagram size={18} />
                  </span>
                  <span className="profile-card__number">{profile.index} · {profile.handle}</span>
                </div>
                <span className="profile-card__name">{profile.name}</span>
                <span className="profile-card__link">
                  <Instagram size={13} /> OPEN INSTAGRAM <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-shell intro-grid" data-reveal>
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
          <div className="section-heading section-heading--light" data-reveal>
            <div>
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> SERVICES, WITH A POINT OF VIEW</p>
              <h2>THE RIGHT KIND<br />OF <span>EXTRA.</span></h2>
            </div>
            <p className="section-heading__aside">A bit of strategy.<br />A lot of intention.<br />No copy-paste.</p>
          </div>

          <div className="service-grid">
            {services.map(({ number, icon: Icon, title, details, chips, className }, index) => (
              <article
                className={`service-card ${className}`}
                key={number}
                data-reveal
                data-reveal-delay={String(index)}
              >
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

      <section className="cafe-section">
        <div className="section-shell cafe-layout">
          <div className="cafe-art" aria-hidden="true" data-reveal>
            <div className="cafe-ring cafe-ring--outer" />
            <div className="cafe-ring cafe-ring--inner" />
            <div className="cafe-stamp"><Coffee size={61} strokeWidth={1.4} /><span>BREWED<br />WITH INTENT</span></div>
            <span className="cafe-star cafe-star--one">✳</span>
            <span className="cafe-star cafe-star--two">✳</span>
            <span className="cafe-tape">NO COOKIE-CUTTERS</span>
          </div>
          <div className="cafe-copy" data-reveal data-reveal-delay="1">
            <p className="eyebrow"><span className="eyebrow__dot" /> HOSPITALITY HAS OUR HEART</p>
            <h2>CAFÉ CULTURE.<br /><span>BUILT TO GROW.</span></h2>
            <p className="cafe-copy__body">We’ve worked with 30+ café businesses—helping good places find their people, show up with personality and make every first impression count.</p>
            <div className="cafe-stat"><strong>30<span>+</span></strong><span>CAFÉ BUSINESSES<br />AND COUNTING</span></div>
          </div>
        </div>
      </section>

      <section className="final-cta" id="final-cta">
        <div className="final-cta__inner" data-reveal>
          <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> WORK WITH US</p>
          <h2>LET&apos;S MAKE<br />SOMETHING <span>IMPOSSIBLE</span><br />TO IGNORE<span className="final-cta__period">.</span></h2>
          <div className="final-cta__bottom">
            <p>GOT A PROJECT IN MIND?<br />GET A QUOTE DIRECTLY.</p>
            <div className="final-cta__actions">
              <a className="button button--pink" href="tel:+919150890205">
                <Phone size={17} /> GET QUOTE · 9150890205
              </a>
              <a className="button button--outline-light" href="https://wa.me/919150890205" target="_blank" rel="noreferrer">
                WHATSAPP US <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <span className="final-spark final-spark--one" aria-hidden="true">✳</span>
          <span className="final-spark final-spark--two" aria-hidden="true">✴</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#top" aria-label="BUILDICY, back to top">
          <img src="/buildicy-logo.png" alt="BUILDICY logo" className="wordmark__logo" />
          <span>BUILDICY<span className="wordmark__period">.</span></span>
        </a>
        <div className="footer-contact">
          <span>WORK WITH US / GET A QUOTE</span>
          <a href="tel:+919150890205">
            <Phone size={13} /> +91 91508 90205
          </a>
        </div>
        <a className="footer-up" href="#top">BACK TO THE TOP <ArrowUpRight size={16} /></a>
      </footer>
    </main>
  );
}
