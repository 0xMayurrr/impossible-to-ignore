import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import type { AdminProject, AdminReel } from "../lib/admin-store";
import { useChristmasMode } from "../lib/theme-settings";
import { useMarketRegion, type MarketRegion } from "../lib/region";
import { BrandLockup, RegionToggle } from "../components/BrandLockup";
import {
  OruboxDifferentiationSection,
  OruboxReportingSection,
  OruboxSystemConnector,
} from "../components/OruboxSections";
import {
  ORUBOX_FAQS,
  ORUBOX_PACKAGES,
  ORUBOX_PRIORITY_INDUSTRIES,
} from "../lib/orubox-data";

const SUPABASE_URL = "https://vjoidsvqghfviiqluhcq.supabase.co";
const SUPABASE_KEY = "sb_publishable_ej0zYqQqayLZA-cKafW2hQ_Wh81NmwT";
const SITE_URL = "https://portfolio.buildicy.com";

async function fetchPublicTable<T>(table: string): Promise<T[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&order=created_at.asc`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
  });
  if (!res.ok) return [];
  return (await res.json()) as T[];
}
import {
  CustomCursor,
  CursorAura,
  GrainOverlay,
  MagneticWrap,
  ScrollRail,
  TiltCard,
  useScrollPhysics,
} from "../components/MotionEffects";
import {
  ButtonSnowCap,
  CandyHolly,
  FooterCornerLights,
  HeaderSnowCap,
  SantaHat,
  SnowfallCanvas,
  StringLights,
} from "../components/ChristmasEffects";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Instagram,
  Layers,
  Megaphone,
  Menu,
  MessageCircle,
  Phone,
  Play,
  TrendingUp,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
const kindredDropImage = { url: "/images/kindred-drop.webp" };
const rsTechnologiesImage = { url: "/images/rs-technologies.webp" };
const vibeStayImage = { url: "/images/vibestayy.webp" };
const kRamenImage = { url: "/images/k-ramen.webp" };
const ghostNoodleImage = { url: "/images/ghost-noodle.webp" };
const dharaniDatesImage = { url: "/images/dharani-dates.webp" };
const reelOneCover = { url: "/images/reel-01-cover.webp" };
const reelTwoCover = { url: "/images/reel-02-cover.webp" };
const reelThreeCover = { url: "/images/reel-03-cover.webp" };
const reelFiveCover = { url: "/images/reel-05-cover.webp" };
const reelSixCover = { url: "/images/reel-06-cover.webp" };
const reelSevenCover = { url: "/images/reel-07-cover.webp" };
const reelEightCover = { url: "/images/reel-08-cover.webp" };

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
  {
    id: "Dg-EizekjpR",
    creator: "Lotus Hyundai",
    title: "Hyundai VERNA — Drive the story",
    category: "Automotive",
    cover: reelSixCover.url,
    video: "/videos/reel-06.mp4",
  },
  {
    id: "DgVDCGPt-6o",
    creator: "The Surprise Makers",
    title: "Celebrations made unforgettable",
    category: "Events & Celebrations",
    cover: reelSevenCover.url,
    video: "/videos/reel-07.mp4",
  },
  {
    id: "Dg9Q3Dpx87T",
    creator: "Prolife Fitness",
    title: "Power, sweat, and momentum",
    category: "Fitness",
    cover: reelEightCover.url,
    video: "/videos/reel-08.mp4",
  },
] as const;

interface ServicePillar {
  number: string;
  icon: typeof Layers;
  title: string;
  details: string;
  items: readonly string[];
  chips: readonly string[];
  className: string;
}

const servicesByRegion: Record<MarketRegion, readonly ServicePillar[]> = {
  in: [
    {
      number: "01",
      icon: Layers,
      title: "Digital\nFoundation",
      details:
        "Credible websites, landing pages, ongoing upkeep, SEO fundamentals, and Google visibility so buyers trust you on first search.",
      items: [
        "Website development",
        "Landing pages",
        "Website maintenance",
        "SEO foundations",
        "Google Business Profile optimisation",
      ],
      chips: ["WEBSITES", "SEO", "GOOGLE PROFILE"],
      className: "service-card--yellow",
    },
    {
      number: "02",
      icon: Megaphone,
      title: "Digital\nPresence",
      details:
        "Consistent short-form video, social management, and creative strategy that keep your business active and memorable every month.",
      items: [
        "Short-form video production",
        "Reels editing",
        "Social media management",
        "Monthly content strategy",
        "Branding and creative services",
      ],
      chips: ["REELS", "SOCIAL MEDIA", "BRANDING"],
      className: "service-card--pink",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Digital\nConversion",
      details:
        "Connected enquiry tools and campaign management that turn online attention into WhatsApp chats and qualified customer leads.",
      items: [
        "WhatsApp integration",
        "AI-powered enquiry assistance",
        "Lead capture",
        "Advertising campaign management",
        "Performance optimisation",
      ],
      chips: ["WHATSAPP", "LEAD CAPTURE", "ADS MGMT"],
      className: "service-card--paper",
    },
  ],
  global: [
    {
      number: "01",
      icon: Layers,
      title: "Digital\nFoundation",
      details:
        "Websites, landing pages, brand identity, and ongoing website maintenance managed seamlessly by one dedicated team.",
      items: ["Website development", "Landing pages", "Brand identity", "Website maintenance"],
      chips: ["WEBSITES", "LANDING PAGES", "BRAND IDENTITY", "MAINTENANCE"],
      className: "service-card--yellow",
    },
    {
      number: "02",
      icon: Megaphone,
      title: "Digital\nPresence",
      details:
        "Social media management, Reels, graphic design, and brand consistency executed on a reliable monthly partnership.",
      items: [
        "Social media management",
        "Reels and content creation",
        "Graphic design",
        "Brand consistency",
      ],
      chips: ["SOCIAL", "REELS", "DESIGN", "CONSISTENCY"],
      className: "service-card--pink",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Digital\nGrowth",
      details:
        "SEO, digital strategy, website optimisation, and continuous digital performance improvement across target markets.",
      items: [
        "SEO",
        "Digital strategy",
        "Website optimisation",
        "Digital performance improvement",
      ],
      chips: ["SEO", "STRATEGY", "OPTIMISATION", "PERFORMANCE"],
      className: "service-card--paper",
    },
  ],
};

const heroByRegion: Record<
  MarketRegion,
  {
    line1: string;
    highlight: string;
    afterHighlight: string;
    ariaLabel: string;
    sub: string;
    badge: string;
  }
> = {
  in: {
    line1: "MORE THAN JUST",
    highlight: "AN",
    afterHighlight: "AGENCY.",
    ariaLabel: "More than just an agency.",
    sub: "Website, content, marketing & enquiries — one team, one subscription.",
    badge: "INDIA · ORU BOX BY BUILDICY",
  },
  global: {
    line1: "YOUR ENTIRE DIGITAL TEAM.",
    highlight: "ONE",
    afterHighlight: "SUBSCRIPTION.",
    ariaLabel: "Your Entire Digital Team. One Subscription.",
    sub: "From websites and branding to content and digital growth, ONEBOX helps businesses manage their digital presence through one dedicated team.",
    badge: "INTERNATIONAL · ONEBOX BY BUILDICY",
  },
};

const introSlidesByRegion: Record<
  MarketRegion,
  readonly { line1: string; line2: string; body: string }[]
> = {
  in: [
    {
      line1: "Your digital",
      line2: "growth team.",
      body: "ORU BOX is an integrated digital growth subscription for Indian businesses. Get website, social media, Reels, SEO, advertising management, and enquiry automation coordinated under one roof.",
    },
    {
      line1: "Zero vendor",
      line2: "juggling.",
      body: "Instead of managing separate freelancers for web, video, SEO, and ads, one dedicated team keeps your website and marketing working together every month.",
    },
    {
      line1: "One plan.",
      line2: "Steady execution.",
      body: "Predictable INR subscription pricing, clear monthly deliverables, and one point of contact — built for startups, SMEs, and growing brands across India.",
    },
  ],
  global: [
    {
      line1: "One dedicated team.",
      line2: "Your digital department.",
      body: "ONEBOX gives international businesses a single outsourced team for websites, branding, social media, and ongoing growth.",
    },
    {
      line1: "Monthly rhythm.",
      line2: "Consistent across channels.",
      body: "No juggling separate freelancers or agencies. One ongoing partnership keeps your website, content, and brand identity aligned.",
    },
    {
      line1: "Built for scale.",
      line2: "Ready for any market.",
      body: "Starting with ambitious real estate agencies in Dubai, UAE — engineered to support growing businesses across international markets.",
    },
  ],
};

const packagesByRegion: Record<
  MarketRegion,
  readonly {
    number: string;
    name: string;
    positioningName?: string;
    tagline: string;
    bestFor?: string;
    solves?: string;
    ongoingValue?: string;
    setupFee?: string;
    monthlyFee?: string;
    featured: boolean;
    badge?: string;
    setup: readonly string[];
    monthly: readonly string[];
    quoteUrl: string;
  }[]
> = {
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
      featured: false,
      setup: [
        "5-page business website",
        "Website setup and launch",
        "Basic SEO",
      ],
      monthly: [
        "4 Reels per month",
        "Social media management (up to 2 platforms)",
        "Ongoing basic SEO & support",
      ],
      quoteUrl: "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20quote%20for%20the%20Starter%20package.",
    },
    {
      number: "02",
      name: "Growth",
      tagline: "Our flagship monthly partnership — website, Reels, SEO & lead capture managed as one.",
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
      quoteUrl: "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20quote%20for%20the%20Growth%20package.",
    },
    {
      number: "03",
      name: "Pro",
      tagline: "Full outsourced digital partnership with web, content, SEO & agreed automation workflows.",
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
      quoteUrl: "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20quote%20for%20the%20Pro%20package.",
    },
  ],
};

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

const SEO_KEYWORDS = [
  "ORU BOX",
  "ORU BOX by BUILDICY",
  "BUILDICY",
  "digital growth subscription",
  "digital marketing services for businesses in India",
  "website development",
  "social media management",
  "business growth solutions",
  "website and marketing services",
  "custom website design",
  "Instagram Reels production",
  "local SEO services",
  "Google Business Profile optimisation",
  "WhatsApp chatbot setup",
  "lead capture",
  "ads campaign management",
  "branding and creative services",
].join(", ");

const faqs = [
  {
    q: "What services does ORU BOX by BUILDICY offer?",
    a: "We combine three growth engines under one roof: digital marketing (Meta Ads, social media management, Instagram Reels shoot/edit/post, and local SEO), custom web development (fast business websites, e-commerce storefronts, and conversion-focused landing pages), and AI automation (WhatsApp chatbots, FAQ bots, lead capture, and intelligent business workflows).",
  },
  {
    q: "How much does a custom website or digital marketing package cost?",
    a: "We offer three flexible tiers — Starter (5-page custom website, FAQ chatbot, basic SEO, and 4 Reels/month), Growth (8-page website, WhatsApp chatbot, ads management, local SEO + blogs, and 8 Reels/month), and Pro (12+ page website, lead-capture bot, branding kit, full SEO, and 12 Reels/month) — plus custom scopes tailored to your goals. Call or WhatsApp +91 91508 90205 for a quote.",
  },
  {
    q: "Do you handle Instagram Reels shooting, editing, posting, and Meta Ads?",
    a: "Yes. Every monthly retainer covers end-to-end social media production — concept planning, shooting, high-retention editing, posting, page management, and boosting or Meta Ads campaigns designed to turn views into qualified leads and store visits.",
  },
  {
    q: "How can AI automation and WhatsApp chatbots help my business?",
    a: "Our AI agents and WhatsApp chatbots answer customer questions 24/7, qualify leads instantly, capture enquiries directly from Instagram or your website, and automate repetitive follow-ups so your team spends less time replying manually and closes more sales.",
  },
  {
    q: "Are your websites mobile-friendly, fast, and SEO-optimized?",
    a: "Every website we build is custom-coded with zero templates, mobile-first responsive layouts, compressed WebP media, clean semantic HTML, structured JSON-LD schema, on-page keyword targeting, and technical speed optimization to help your brand rank organically on Google.",
  },
  {
    q: "Which industries and businesses do you work with?",
    a: "Our live client portfolio spans fashion and e-commerce, confectionery manufacturing, travel and hospitality, restaurants and nightlife, food brands, real estate and construction, education, automotive, events, and fitness studios across India and beyond.",
  },
] as const;

const capabilities = [
  "META & INSTAGRAM ADS",
  "REELS PRODUCTION",
  "SOCIAL MEDIA MANAGEMENT",
  "CUSTOM WEBSITES",
  "E-COMMERCE STORES",
  "TECHNICAL & LOCAL SEO",
  "GOOGLE BUSINESS PROFILE",
  "WHATSAPP CHATBOTS",
  "AI AGENTS & WORKFLOWS",
  "BRANDING & DESIGN",
] as const;

const capabilitiesByRegion: Record<MarketRegion, readonly string[]> = {
  in: [
    "WEBSITE DEVELOPMENT",
    "LANDING PAGES",
    "WEBSITE MAINTENANCE",
    "SEO FOUNDATIONS",
    "GOOGLE BUSINESS PROFILE",
    "SHORT-FORM VIDEO & REELS",
    "SOCIAL MEDIA MANAGEMENT",
    "CONTENT STRATEGY",
    "BRANDING & CREATIVE",
    "WHATSAPP INTEGRATION",
    "AI ENQUIRY ASSISTANCE",
    "ADS MANAGEMENT",
  ],
  global: [
    "WEBSITE DEVELOPMENT",
    "LANDING PAGES",
    "BRAND IDENTITY",
    "WEBSITE MAINTENANCE",
    "SOCIAL MEDIA MANAGEMENT",
    "REELS & CONTENT CREATION",
    "GRAPHIC DESIGN",
    "BRAND CONSISTENCY",
    "SEO & DIGITAL STRATEGY",
    "WEBSITE OPTIMISATION",
    "DIGITAL PERFORMANCE IMPROVEMENT",
  ],
};

const industries = [
  "Fashion & E-Commerce",
  "Restaurants & Nightlife",
  "Travel & Hospitality",
  "Construction & Real Estate",
  "Manufacturing & FMCG",
  "Automotive",
  "Education",
  "Events & Celebrations",
  "Fitness & Wellness",
] as const;

const faqsByRegion: Record<MarketRegion, readonly { q: string; a: string }[]> = {
  in: ORUBOX_FAQS,
  global: [
    {
      q: "What services does ONEBOX by BUILDICY offer?",
      a: "ONEBOX acts as your outsourced digital department across three core pillars: Digital Foundation (website development, landing pages, brand identity, and website maintenance), Digital Presence (social media management, Reels and content creation, graphic design, and brand consistency), and Digital Growth (SEO, digital strategy, website optimisation, and digital performance improvement).",
    },
    {
      q: "How does the monthly partnership pricing work?",
      a: "We offer three structured packages with a one-time setup fee and an ongoing monthly retainer — Starter (5-page website, basic SEO, 4 Reels/month, up to 2 platforms), Growth (8-page website, WhatsApp chatbot, lead capture, 8 Reels/month, up to 3 platforms), and Pro (12+ page website, AI chatbot, agreed automation workflows, 12 Reels/month, up to 4 platforms). View international pricing on /packages or message us for a custom quote.",
    },
    {
      q: "Who is ONEBOX designed for?",
      a: "ONEBOX is built for international businesses that want one dedicated digital team instead of managing multiple freelancers. Our initial market focus is real estate agencies in Dubai, UAE — while keeping our workflows flexible for businesses across multiple industries worldwide.",
    },
    {
      q: "How does Reels production work for international clients?",
      a: "Monthly Reels are edited using client-provided footage and published across your managed social platforms. Local on-site videography, ad budgets, and third-party tools or APIs are charged separately as needed.",
    },
    {
      q: "Can we request AI chatbots and workflow automation?",
      a: "Yes. Growth includes a WhatsApp chatbot and basic lead capture, and Pro includes an AI chatbot plus agreed automation workflows to handle enquiries and repetitive follow-ups.",
    },
    {
      q: "Are websites mobile-friendly, maintained, and SEO-ready?",
      a: "Yes. Every website is custom-built for mobile responsiveness, fast loading, clean semantic HTML, and on-page SEO fundamentals — with ongoing website maintenance and optimisation included in your partnership scope.",
    },
  ],
};

const industriesByRegion: Record<MarketRegion, readonly string[]> = {
  in: [...ORUBOX_PRIORITY_INDUSTRIES],
  global: [
    "Real Estate Agencies (Dubai, UAE)",
    "Travel & Hospitality",
    "Fashion & E-Commerce",
    "Restaurants & Nightlife",
    "Construction & Property",
    "Manufacturing & FMCG",
    "Automotive",
    "Education",
    "Events & Celebrations",
    "Fitness & Wellness",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORU BOX by BUILDICY — Your Business's Digital Growth Team" },
      {
        name: "description",
        content:
          "ORU BOX by BUILDICY is a digital growth subscription offering digital marketing services for businesses in India — website development, social media management, Reels, SEO, and customer enquiry automation under one team.",
      },
      { name: "keywords", content: SEO_KEYWORDS },
      { name: "author", content: "ORU BOX by BUILDICY" },
      { name: "publisher", content: "BUILDICY" },
      { name: "category", content: "Digital Growth Subscription, Website and Marketing Services" },
      { name: "coverage", content: "India, Worldwide" },
      { name: "distribution", content: "global" },
      { name: "rating", content: "general" },
      { name: "geo.region", content: "IN" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        property: "og:title",
        content: "ORU BOX by BUILDICY — Your Business's Digital Growth Team",
      },
      {
        property: "og:description",
        content:
          "One dedicated digital growth team to manage your website, content, marketing and customer enquiries — all under one subscription.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ORU BOX by BUILDICY" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:secure_url", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "ORU BOX by BUILDICY — Your Business's Digital Growth Team",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "ORU BOX by BUILDICY — Your Business's Digital Growth Team",
      },
      {
        name: "twitter:description",
        content:
          "Digital growth subscription for businesses in India: website development, Reels, social media management, SEO, and enquiry automation under one team.",
      },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      {
        name: "twitter:image:alt",
        content: "ORU BOX by BUILDICY — Your Business's Digital Growth Team",
      },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en-IN", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Organization", "ProfessionalService"],
              "@id": `${SITE_URL}/#organization`,
              name: "ORU BOX by BUILDICY",
              alternateName: ["ORU BOX", "BUILDICY"],
              url: `${SITE_URL}/`,
              description:
                "Creative digital marketing, Meta Ads, Instagram Reels production, custom web development, e-commerce, SEO, and AI automation agency.",
              telephone: "+91-91508-90205",
              image: `${SITE_URL}/og-image.png`,
              logo: `${SITE_URL}/icon-512.png`,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-91508-90205",
                contactType: "sales",
                areaServed: "IN",
                availableLanguage: ["English", "Tamil", "Hindi"],
              },
              sameAs: [
                "https://www.instagram.com/chiclovefashion_official__clf/",
                "https://www.instagram.com/lotusgrandprojects/",
                "https://www.instagram.com/brindhavan_vidhyalaya/",
                "https://www.instagram.com/ajmall_official/",
              ],
              areaServed: [
                { "@type": "Country", name: "India" },
                { "@type": "Place", name: "Worldwide" },
              ],
              knowsAbout: [
                "Digital Marketing",
                "Meta Ads",
                "Instagram Reels Production",
                "Social Media Management",
                "Web Development",
                "E-Commerce Websites",
                "Search Engine Optimization",
                "Local SEO",
                "Google Business Profile Optimization",
                "AI Automation",
                "WhatsApp Chatbots",
                "AI Agents",
                "Lead Generation",
                "Brand Strategy",
              ],
              priceRange: "₹₹",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital Marketing, Web Development & AI Automation Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Digital Marketing & Performance Campaigns",
                      description:
                        "Meta Ads, Facebook & Instagram campaigns, boosting, audience targeting, and measurable lead generation.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Instagram Reels Production & Social Media Management",
                      description:
                        "End-to-end Reels shooting, high-retention editing, copywriting, scheduling, and full page management.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Custom Web Development & E-Commerce",
                      description:
                        "Mobile-first custom business websites, fast e-commerce stores, and conversion-focused landing pages.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Technical & Local SEO",
                      description:
                        "On-page keywords, Core Web Vitals speed optimization, Google Business Profile setup, schema markup, and blog content.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "AI Automation & WhatsApp Chatbots",
                      description:
                        "24/7 FAQ bots, WhatsApp lead-capture chatbots, AI agents, and intelligent business workflows.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Branding & Creative Direction",
                      description:
                        "Visual identity kits, bold editorial design systems, and campaign creative crafted to stop the scroll.",
                    },
                  },
                ],
              },
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: "ORU BOX by BUILDICY",
              description: "Creative Marketing · Web · AI Automation",
              inLanguage: "en-IN",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: "ORU BOX by BUILDICY — Creative Marketing · Web · AI Automation",
              description:
                "Creative digital marketing, custom websites, e-commerce, Instagram Reels, SEO, and AI automation built to turn attention into growth.",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#organization` },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: `${SITE_URL}/og-image.png`,
                width: 1200,
                height: 630,
              },
              inLanguage: "en-IN",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Client Work", item: `${SITE_URL}/#work` },
                { "@type": "ListItem", position: 3, name: "Reels", item: `${SITE_URL}/#reels` },
                { "@type": "ListItem", position: 4, name: "Services", item: `${SITE_URL}/#services` },
                { "@type": "ListItem", position: 5, name: "Packages", item: `${SITE_URL}/#packages` },
                { "@type": "ListItem", position: 6, name: "FAQ", item: `${SITE_URL}/#faq` },
              ],
            },
            {
              "@type": "ItemList",
              name: "Live Client Websites Built by ORU BOX by BUILDICY",
              itemListElement: websites.map((site, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: `${site.name} — ${site.kind}`,
                url: site.url,
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: ORUBOX_FAQS.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a,
                },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function JellyText({ text, highlight = false }: { text: string; highlight?: boolean }) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [dragState, setDragState] = useState<{ key: string; dx: number; dy: number } | null>(null);
  const originRef = useRef<{ x: number; y: number } | null>(null);

  const words = text.split(" ");

  return (
    <span className={highlight ? "hero-title__accent" : undefined}>
      {words.map((word, wIdx) => (
        <span key={`${wIdx}-${word}`}>
          <span className="jelly-word">
            {word.split("").map((char, cIdx) => {
              const key = `${wIdx}-${cIdx}-${char}`;
              const isDragging = dragState?.key === key;
              const sx = isDragging ? Math.min(1.65, Math.max(0.7, 1 + Math.abs(dragState.dx) / 42)) : 1;
              const sy = isDragging ? Math.min(1.65, Math.max(0.65, 1 + Math.abs(dragState.dy) / 42 - Math.abs(dragState.dx) / 140)) : 1;
              const tx = isDragging ? dragState.dx * 0.35 : 0;
              const ty = isDragging ? dragState.dy * 0.35 : 0;

              return (
                <span
                  key={key}
                  className={activeKey === key ? "jelly-char jelly-char--boing" : "jelly-char"}
                  style={
                    isDragging
                      ? {
                          transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${sx.toFixed(2)}, ${sy.toFixed(2)})`,
                          transition: "none",
                        }
                      : undefined
                  }
                  onPointerEnter={() => {
                    setActiveKey(null);
                    requestAnimationFrame(() => setActiveKey(key));
                  }}
                  onAnimationEnd={() => {
                    if (activeKey === key) setActiveKey(null);
                  }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    originRef.current = { x: e.clientX, y: e.clientY };
                    setDragState({ key, dx: 0, dy: 0 });
                  }}
                  onPointerMove={(e) => {
                    if (!originRef.current || dragState?.key !== key) return;
                    setDragState({
                      key,
                      dx: Math.max(-45, Math.min(45, e.clientX - originRef.current.x)),
                      dy: Math.max(-45, Math.min(45, e.clientY - originRef.current.y)),
                    });
                  }}
                  onPointerUp={() => {
                    originRef.current = null;
                    setDragState(null);
                    setActiveKey(key);
                  }}
                  onPointerCancel={() => {
                    originRef.current = null;
                    setDragState(null);
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wIdx < words.length - 1 && <span className="jelly-space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

const SECTION_IDS = [
  "top",
  "work",
  "reels",
  "about",
  "services",
  "why-orubox",
  "packages",
  "reporting",
  "faq",
  "final-cta",
] as const;

const RAIL_ITEMS_IN = [
  { id: "top", label: "TOP" },
  { id: "work", label: "WORK" },
  { id: "reels", label: "REELS" },
  { id: "services", label: "SOLUTIONS" },
  { id: "why-orubox", label: "WHY US" },
  { id: "packages", label: "PACKAGES" },
  { id: "faq", label: "FAQ" },
  { id: "final-cta", label: "CONTACT" },
] as const;

const RAIL_ITEMS_GLOBAL = [
  { id: "top", label: "TOP" },
  { id: "work", label: "WORK" },
  { id: "reels", label: "REELS" },
  { id: "about", label: "ABOUT" },
  { id: "services", label: "SERVICES" },
  { id: "packages", label: "PACKAGES" },
  { id: "faq", label: "FAQ" },
  { id: "final-cta", label: "CONTACT" },
] as const;

function Index() {
  const [region, setRegion] = useMarketRegion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [playingReel, setPlayingReel] = useState<string | null>(null);
  const [unmutedReel, setUnmutedReel] = useState<string | null>(null);
  const [introSlide, setIntroSlide] = useState(0);
  const [introPaused, setIntroPaused] = useState(false);
  const isGlobal = region === "global";
  const brandLabel = isGlobal ? "ONEBOX" : "ORU BOX";
  const activeHero = heroByRegion[region];
  const activeIntroSlides = introSlidesByRegion[region];
  const currentIntroSlide = activeIntroSlides[introSlide] ?? activeIntroSlides[0];
  const activeServices = servicesByRegion[region];
  const activePackages = packagesByRegion[region];
  const activeFaqs = faqsByRegion[region];
  const activeCapabilities = capabilitiesByRegion[region];
  const activeIndustries = industriesByRegion[region];
  const christmasMode = useChristmasMode();
  const { scrolled, activeSection } = useScrollPhysics(SECTION_IDS);
  const logoIconSrc = christmasMode ? "/images/oru-box-icon-xmas.webp" : "/images/oru-box-icon.webp";
  const logoWordmarkSrc = christmasMode ? "/images/oru-box-wordmark-xmas.webp" : "/images/oru-box-wordmark.webp";
  const logoIconSize = christmasMode ? { width: 220, height: 280 } : { width: 155, height: 240 };
  const logoWordmarkSize = christmasMode ? { width: 520, height: 159 } : { width: 420, height: 126 };
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const introSectionRef = useRef<HTMLElement | null>(null);
  const introTouchX = useRef<number | null>(null);
  const reelsSectionRef = useRef<HTMLElement | null>(null);
  const [adminProjects, setAdminProjects] = useState<AdminProject[]>([]);
  const [adminReels, setAdminReels] = useState<AdminReel[]>([]);

  // Lightweight REST fetch avoids pulling ~57 KiB of @supabase/supabase-js into the public home bundle
  useEffect(() => {
    fetchPublicTable<AdminProject>("admin_projects").then(setAdminProjects).catch(() => {});
    fetchPublicTable<AdminReel>("admin_reels").then(setAdminReels).catch(() => {});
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
    const getUnrevealed = () =>
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed="true"])');

    const revealInView = () => {
      const vh = window.innerHeight || 900;
      getUnrevealed().forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Reveal anything intersecting or already scrolled above the fold
        if (rect.top < vh + 120) {
          el.setAttribute("data-revealed", "true");
        }
      });
    };

    const targets = getUnrevealed();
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

    // Immediate check + passive scroll fallback so anchor jumps & fast scrolls never leave sections blank
    const rafId = requestAnimationFrame(revealInView);
    window.addEventListener("scroll", revealInView, { passive: true });
    window.addEventListener("resize", revealInView, { passive: true });

    // Safety fallback: ensure all cards are revealed even if an observer tick is throttled
    const safetyTimer = window.setTimeout(revealInView, 600);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", revealInView);
      window.removeEventListener("resize", revealInView);
      observer.disconnect();
    };
  }, [adminProjects, adminReels, region]);

  // Keep hero background video playing immediately when visible (respects Data Saver / reduced motion)
  useEffect(() => {
    const hero = heroSectionRef.current;
    const video = heroVideoRef.current;
    if (!hero || !video || typeof IntersectionObserver === "undefined") return;

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (conn?.saveData || reduce) return;

    const ensureHeroVideo = () => {
      const deferred = video.dataset["src"];
      if (deferred && !video.src) {
        video.src = deferred;
        video.load();
      }
    };

    ensureHeroVideo();
    video.play().catch(() => {});

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          ensureHeroVideo();
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Lazy-load reel videos only when approaching viewport, and play/pause automatically
  useEffect(() => {
    const section = reelsSectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const videos = section.querySelectorAll<HTMLVideoElement>("video[data-reel-video]");
    if (!videos.length) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const video = entry.target as HTMLVideoElement;
          const deferredSrc = video.dataset["src"];
          if (deferredSrc && !video.src) {
            video.src = deferredSrc;
            video.load();
          }
          loadObserver.unobserve(video);
        });
      },
      { rootMargin: "320px 0px" },
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            const deferredSrc = video.dataset["src"];
            if (deferredSrc && !video.src) {
              video.src = deferredSrc;
              video.load();
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 },
    );

    videos.forEach((video) => {
      loadObserver.observe(video);
      playObserver.observe(video);
    });
    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [adminReels]);

  // Zero-re-render intro stretch driven via CSS custom property only when visible
  useEffect(() => {
    const el = introSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let rafId = 0;
    let active = false;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(-1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh));
      el.style.setProperty("--intro-stretch", progress.toFixed(3));
    };

    const onScroll = () => {
      if (!active || rafId) return;
      rafId = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (entries) => {
        active = Boolean(entries[0]?.isIntersecting);
        if (active) onScroll();
      },
      { rootMargin: "160px 0px" },
    );

    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const cycleIntroSlide = (dir = 1) => {
    setIntroSlide((prev) => (prev + dir + activeIntroSlides.length) % activeIntroSlides.length);
  };

  useEffect(() => {
    if (introPaused) return;
    const id = window.setInterval(() => {
      setIntroSlide((prev) => (prev + 1) % activeIntroSlides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [introPaused, activeIntroSlides.length]);

  useEffect(() => {
    if (scrolled) setMenuOpen(false);
  }, [scrolled]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="page-shell">
      <GrainOverlay />
      {christmasMode && <SnowfallCanvas />}
      <CustomCursor />
      <ScrollRail items={isGlobal ? RAIL_ITEMS_GLOBAL : RAIL_ITEMS_IN} activeId={activeSection} />
      <div className="scroll-progress" aria-hidden="true" />
      <header
        className={
          scrolled
            ? "site-header site-header--scrolled"
            : christmasMode
              ? "site-header xmas-header"
              : "site-header"
        }
      >
        {christmasMode && !scrolled && (
          <>
            <HeaderSnowCap />
            <SantaHat className="xmas-header__hat" />
            <CandyHolly className="xmas-header__holly" />
            <StringLights count={14} variant="header" />
          </>
        )}
        <div className="site-header__inner">
          <a className="brand-lockup-link" href="#top" aria-label={`${brandLabel} by BUILDICY, back to top`}>
            <BrandLockup region={region} iconSrc={logoIconSrc} wordmarkSrc={logoWordmarkSrc} />
          </a>

          <nav
            className={menuOpen ? "site-nav site-nav--open" : "site-nav"}
            id="site-navigation"
            aria-label="Main navigation"
          >
            <a href="#services" onClick={closeMenu}>SERVICES</a>
            <a href="#packages" onClick={closeMenu}>PACKAGES</a>
            <a href="#work" onClick={closeMenu}>WORK</a>
            <a href="#reels" onClick={closeMenu}>REELS</a>
            <a href="#about" onClick={closeMenu}>ABOUT</a>
            <RegionToggle region={region} onChange={setRegion} compact />
            <a className="nav-cta" href={isGlobal ? "#final-cta" : "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20talk%20to%20your%20team."} target={isGlobal ? undefined : "_blank"} rel={isGlobal ? undefined : "noreferrer"} onClick={closeMenu}>
              {isGlobal ? "LET'S GET LOUD" : "TALK TO OUR TEAM"} <ArrowUpRight size={17} />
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

      <section className={christmasMode ? "hero hero--xmas" : "hero"} id="top" ref={heroSectionRef} aria-labelledby="hero-title">
        <video
          ref={heroVideoRef}
          className="hero-bg-video"
          data-src="/videos/hero-bg-opt.mp4"
          poster="/images/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className={christmasMode ? "hero-bg-scrim hero-bg-scrim--xmas" : "hero-bg-scrim"} aria-hidden="true" />
        {christmasMode && (
          <>
            <img
              src="/images/hero-xmas-frame.webp"
              alt=""
              width={1440}
              height={752}
              className="hero-xmas-frame"
              decoding="async"
              fetchPriority="high"
              aria-hidden="true"
            />
            <div className="hero-xmas-glow hero-xmas-glow--tree" aria-hidden="true" />
            <div className="hero-xmas-glow hero-xmas-glow--lamp" aria-hidden="true" />
            <div className="hero-xmas-snowbank" aria-hidden="true" />
          </>
        )}
        <div className="hero-grid-lines" aria-hidden="true" />
        {!christmasMode && (
          <>
            <div className="ambient-orb ambient-orb--amber" style={{ left: "8%", top: "12%" }} aria-hidden="true" />
            <div className="ambient-orb ambient-orb--acid" style={{ right: "6%", bottom: "6%" }} aria-hidden="true" />
          </>
        )}
        <CursorAura color="amber" />
        <div className="hero-center">
          <div className="hero-copy-block">
            <h1
              key={region}
              className={
                [
                  "hero-title",
                  christmasMode ? "hero-title--xmas" : "",
                  isGlobal ? "hero-title--global" : "hero-title--orubox",
                ]
                  .filter(Boolean)
                  .join(" ")
              }
              id="hero-title"
              aria-label={activeHero.ariaLabel}
            >
              <span className="hero-line-wrap">
                <JellyText text={activeHero.line1} />
                {christmasMode && <SantaHat className="hero-title__santa-hat" />}
              </span>
              <br />
              <JellyText text={activeHero.highlight} highlight />{" "}
              <JellyText text={activeHero.afterHighlight} />
            </h1>
            <p className="hero-sub">
              {activeHero.sub}
            </p>
            <div className="hero-actions">
              {christmasMode ? (
                <>
                  <MagneticWrap>
                    <span className="xmas-cta-wrap">
                      <ButtonSnowCap />
                      <a
                        className="button button--xmas-primary"
                        href={isGlobal ? "#work" : "#packages"}
                        data-cursor={isGlobal ? "VIEW" : "PACKAGES"}
                      >
                        {isGlobal ? "SEE OUR WORK" : "EXPLORE OUR PACKAGES"} <ArrowRight size={18} />
                      </a>
                    </span>
                  </MagneticWrap>
                  <MagneticWrap strength={0.2}>
                    <a
                      className="button button--xmas-glass"
                      href={isGlobal ? "#packages" : "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20book%20a%20free%20consultation."}
                      target={isGlobal ? undefined : "_blank"}
                      rel={isGlobal ? undefined : "noreferrer"}
                      data-cursor={isGlobal ? "PRICING" : "BOOK"}
                    >
                      {isGlobal ? "VIEW PACKAGES" : "BOOK A FREE CONSULTATION"} <ArrowUpRight size={16} />
                    </a>
                  </MagneticWrap>
                </>
              ) : (
                <>
                  <MagneticWrap>
                    <a
                      className="button button--pink"
                      href={isGlobal ? "#work" : "#packages"}
                      data-cursor={isGlobal ? "VIEW" : "PACKAGES"}
                    >
                      {isGlobal ? "SEE OUR WORK" : "EXPLORE OUR PACKAGES"} <ArrowRight size={18} />
                    </a>
                  </MagneticWrap>
                  <MagneticWrap strength={0.2}>
                    <a
                      className="hero-text-cta"
                      href={isGlobal ? "#packages" : "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20book%20a%20free%20consultation."}
                      target={isGlobal ? undefined : "_blank"}
                      rel={isGlobal ? undefined : "noreferrer"}
                      data-cursor={isGlobal ? "PRICING" : "BOOK"}
                    >
                      {isGlobal ? "VIEW PACKAGES" : "BOOK A FREE CONSULTATION"} <ArrowUpRight size={16} />
                    </a>
                  </MagneticWrap>
                </>
              )}
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#work" aria-label="Scroll to learn more">
          <span className="scroll-cue__line" aria-hidden="true" />
          <span>SCROLL FOR THE GOOD STUFF</span>
        </a>
        <span className="hero-index">{isGlobal ? "ONE DEDICATED TEAM. ONEBOX BY BUILDICY." : "INDEPENDENT THINKING. ORU BOX ENERGY."}</span>
      </section>

      <section className="work-section" id="work">
        <div className="section-shell">
          <div className="section-heading work-heading">
            <div data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot" /> CLIENT WORK</p>
              <h2>OPEN TABS.<br /><span>REAL WORK.</span></h2>
            </div>
            <p className="section-heading__aside" data-reveal="right">
              {isGlobal ? (
                <>{allWebsites.length} selected client builds.<br />Web craft delivered by our BUILDICY team.</>
              ) : (
                <>{allWebsites.length} live client sites.<br />Go on, have a look.</>
              )}
            </p>
          </div>

          <div className="website-grid">
            {allWebsites.map((site, index) => {
              const displayNumber = String(index + 1).padStart(2, "0");
              const fallbackShot = `https://s0.wp.com/mshots/v1/${encodeURIComponent(site.url)}?w=780`;
              const imageSrc =
                !site.image || site.image.includes("mini.s-shot.ru") || site.image.includes("thum.io")
                  ? fallbackShot
                  : site.image;
              return (
                <article
                  className="website-card"
                  key={`${displayNumber}-${site.name}-${site.url}`}
                  data-reveal="clip"
                  data-reveal-delay={String(index % 3)}
                >
                  <TiltCard maxTilt={5} cursorLabel="OPEN ↗">
                    <a className={`website-preview website-preview--${site.color}`} href={site.url} target="_blank" rel="noreferrer" aria-label={`Open ${site.name} website`}>
                      <img
                        src={imageSrc}
                        alt={site.alt}
                        width={780}
                        height={487}
                        loading="lazy"
                        decoding="async"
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
                      <span className="website-preview__shine" aria-hidden="true" />
                      <span className="website-preview__corner">CLIENT / {displayNumber}</span>
                      <span className="website-preview__open"><ExternalLink size={20} /></span>
                    </a>
                  </TiltCard>
                  <div className="website-card__caption">
                    <div className="website-card__title-row">
                      <span className="website-card__number">{displayNumber}</span>
                      <h3>{site.name}</h3>
                    </div>
                    <span className="website-card__kind">{site.kind}</span>
                    <a className="live-link" href={site.url} target="_blank" rel="noreferrer" aria-label={`Open ${site.name} live website`} data-cursor="VISIT">
                      LIVE WEBSITE <span className="sr-only">— {site.name}</span> <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="work-footnote" data-reveal>ACTUAL CLIENT SITES. OPEN THE PREVIEW TO STEP INSIDE ↗</p>
        </div>
      </section>

      <section className="reels-section" id="reels" ref={reelsSectionRef}>
        <div className="section-shell">
          <div className="section-heading reels-heading">
            <div data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--ink" /> CLIENT SOCIAL &amp; REELS</p>
              <h2>HIT PLAY.<br /><span>FEEL THE FEED.</span></h2>
            </div>
            <p className="section-heading__aside" data-reveal="right">
              {isGlobal ? (
                <>{allReels.length} real client Reels.<br />Produced &amp; managed by our dedicated team.</>
              ) : (
                <>{allReels.length} real client Reels.<br />All pages handled by us.</>
              )}
            </p>
          </div>

          <div className="reel-grid">
            {allReels.map((reel, index) => {
              const isPlaying = playingReel === reel.id;
              const isUnmuted = unmutedReel === reel.id;
              return (
                <article
                  className={`reel-card reel-card--${index + 1}`}
                  key={reel.id}
                  data-reveal="clip"
                  data-reveal-delay={String(index % 4)}
                >
                  <TiltCard
                    maxTilt={4}
                    cursorLabel={reel.video ? (isUnmuted ? "MUTE" : "SOUND") : "PLAY"}
                    className="reel-card__visual"
                  >
                    {reel.video ? (
                      <>
                        <video
                          data-reel-video
                          data-src={reel.video}
                          poster={reel.cover}
                          muted={!isUnmuted}
                          loop
                          playsInline
                          preload="none"
                          onClick={() => {
                            if (!isUnmuted) setUnmutedReel(reel.id);
                            else setUnmutedReel(null);
                          }}
                        >
                          <track kind="captions" src="/captions/reel.vtt" srcLang="en" label="English" />
                        </video>
                        <button
                          className={isUnmuted ? "reel-sound reel-sound--active" : "reel-sound"}
                          type="button"
                          onClick={() => setUnmutedReel(isUnmuted ? null : reel.id)}
                          aria-label={isUnmuted ? `Mute ${reel.title}` : `Unmute ${reel.title}`}
                        >
                          {isUnmuted ? <Volume2 size={15} /> : <VolumeX size={15} />}
                        </button>
                        <span className="reel-mark">
                          <span className="reel-mark__dot" aria-hidden="true" />
                          <Instagram size={14} /> REAL REEL
                          {isUnmuted && (
                            <span className="reel-eq" aria-hidden="true"><i /><i /><i /></span>
                          )}
                        </span>
                      </>
                    ) : (
                      <>
                        {!isPlaying && reel.cover && (
                          <img src={reel.cover} alt={`${reel.creator} Instagram Reel cover`} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }} />
                        )}
                        <iframe
                          title={`${reel.title} — Instagram Reel`}
                          src={`https://www.instagram.com/p/${reel.id}/embed/`}
                          allow="autoplay; encrypted-media; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                          scrolling="no"
                          style={{ border: 0, display: "block", width: "100%", height: "100%", position: "relative", zIndex: 0 }}
                        />
                        {!isPlaying && (
                          <button className="reel-play" type="button" onClick={() => setPlayingReel(reel.id)} aria-label={`Play Instagram Reel: ${reel.title}`} style={{ zIndex: 2 }}>
                            <span><Play size={22} fill="currentColor" /></span>
                          </button>
                        )}
                        <span className="reel-mark" style={{ zIndex: 2 }}>
                          <span className="reel-mark__dot" aria-hidden="true" />
                          <Instagram size={14} /> REAL REEL
                        </span>
                      </>
                    )}
                  </TiltCard>
                  <div className="reel-card__caption">
                    <p className="reel-card__creator">{reel.creator}<span>{reel.category}</span></p>
                    <h3>{reel.title}</h3>
                    <a href={`https://www.instagram.com/reel/${reel.id}/`} target="_blank" rel="noreferrer" aria-label={`Open ${reel.title} on Instagram`} data-cursor="OPEN ↗">
                      OPEN ON INSTAGRAM <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="profile-row" data-reveal="scale">
            <div className="profile-row__intro">
              <span><Instagram size={13} /> CLIENT PAGES WE HANDLE</span>
              <p>GOOD PEOPLE.<br />GOOD STORIES.</p>
            </div>
            {profiles.map((profile, idx) => (
              <a
                className="profile-card"
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                key={profile.name}
                data-reveal="scale"
                data-reveal-delay={String(idx % 4)}
                data-cursor="FOLLOW"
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

      <section
        className="intro-section"
        id="about"
        ref={introSectionRef}
        data-cursor="SWIPE"
        onMouseEnter={() => setIntroPaused(true)}
        onMouseLeave={() => setIntroPaused(false)}
        onClick={() => cycleIntroSlide(1)}
        onTouchStart={(e) => {
          introTouchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (introTouchX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? introTouchX.current) - introTouchX.current;
          if (Math.abs(delta) > 36) cycleIntroSlide(delta < 0 ? 1 : -1);
          introTouchX.current = null;
        }}
      >
        <div className="section-shell intro-grid">
          <div className="intro-side" data-reveal="left">
            <p className="eyebrow intro-label">
              <span className="eyebrow__dot" />{" "}
              {isGlobal ? "YOUR OUTSOURCED DIGITAL DEPARTMENT" : "YOUR DIGITAL GROWTH PARTNER"}
            </p>
            <BrandLockup
              region={region}
              iconSrc={logoIconSrc}
              wordmarkSrc={logoWordmarkSrc}
              className="brand-lockup--intro"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="intro-controls" aria-label="Story slide indicator">
              <span>0{introSlide + 1} / 0{activeIntroSlides.length} · CLICK OR SWIPE</span>
              <div className="intro-dots">
                {activeIntroSlides.map((slide, idx) => (
                  <button
                    key={slide.line1}
                    type="button"
                    aria-label={`Show statement ${idx + 1}`}
                    className={idx === introSlide ? "intro-dot intro-dot--active" : "intro-dot"}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIntroSlide(idx);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="intro-main" data-reveal="right">
            {currentIntroSlide && (
              <div className="intro-stage" key={`${region}-${introSlide}`}>
                <h2>
                  {currentIntroSlide.line1}
                  <br />
                  <span>{currentIntroSlide.line2}</span>
                </h2>
                <div className="intro-detail">
                  <p>{currentIntroSlide.body}</p>
                  <a
                    className="text-link"
                    href="#services"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {isGlobal ? "EXPLORE YOUR DIGITAL DEPARTMENT" : "EXPLORE OUR THREE PILLARS"} <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="ambient-orb ambient-orb--acid" style={{ left: "-6%", top: "14%" }} aria-hidden="true" />
        <div className="ambient-orb ambient-orb--amber" style={{ right: "-5%", bottom: "10%" }} aria-hidden="true" />
        <CursorAura color="acid" />
        <div className="section-shell">
          <div className="section-heading section-heading--light">
            <div data-reveal="left">
              <p className="eyebrow">
                <span className="eyebrow__dot eyebrow__dot--pink" />{" "}
                {isGlobal ? "ONEBOX · THREE SERVICE PILLARS" : "ORU BOX · THREE INTEGRATED SOLUTIONS"}
              </p>
              <h2>
                {isGlobal ? (
                  <>ONE TEAM.<br />THREE <span>PILLARS.</span></>
                ) : (
                  <>FOUNDATION.<br />PRESENCE. <span>CONVERSION.</span></>
                )}
              </h2>
            </div>
            <p className="section-heading__aside" data-reveal="right">
              {isGlobal ? (
                <>One dedicated team.<br />One monthly partnership.<br />Zero agency juggling.</>
              ) : (
                <>One digital growth subscription.<br />Website, content &amp; enquiries.<br />Managed as one connected system.</>
              )}
            </p>
          </div>

          <div className="service-grid">
            {activeServices.map(({ number, icon: Icon, title, details, items, chips, className }, index) => (
              <div key={`${region}-${number}`} data-reveal="scale" data-reveal-delay={String(index)}>
                <TiltCard maxTilt={6} cursorLabel="EXPLORE" className={`service-card ${className}`}>
                  <div className="service-card__topline"><span>{number} / {isGlobal ? "PILLAR" : "SOLUTION"}</span><Icon size={28} strokeWidth={1.8} /></div>
                  <h3>{title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                  <p>{details}</p>
                  <ul className="service-card__list">
                    {items.map((item) => (
                      <li key={item}>
                        <Check size={13} strokeWidth={2.6} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="service-card__chips">
                    {chips.map((chip) => <span key={chip}>{chip}</span>)}
                  </div>
                  <div className="service-card__arrow" aria-hidden="true"><ArrowUpRight size={21} /></div>
                </TiltCard>
              </div>
            ))}
          </div>

          {!isGlobal && <OruboxSystemConnector />}
        </div>
      </section>

      {!isGlobal && <OruboxDifferentiationSection />}

      <section className="packages-section" id="packages">
        <div className="section-shell">
          <div className="section-heading">
            <div data-reveal="left">
              <p className="eyebrow">
                <span className="eyebrow__dot eyebrow__dot--pink" />{" "}
                {isGlobal ? "ONEBOX · OUTSOURCED DIGITAL PARTNERSHIP" : "ORU BOX · INDIA DIGITAL GROWTH SUBSCRIPTION"}
              </p>
              <h2>
                {isGlobal ? (
                  <>PICK YOUR<br /><span>PARTNERSHIP.</span></>
                ) : (
                  <>PICK YOUR<br /><span>GROWTH PLAN.</span></>
                )}
              </h2>
            </div>
            <div className="packages-heading-right" data-reveal="right">
              <p className="section-heading__aside">
                {isGlobal ? (
                  <>One dedicated team. Ongoing monthly partnership.<br />International quotes in USD.</>
                ) : (
                  <>One-time setup + monthly subscription.<br />Ad spend separate · Request a quote in INR.</>
                )}
              </p>
              <RegionToggle region={region} onChange={setRegion} />
            </div>
          </div>

          <div className="package-grid">
            {activePackages.map((pkg, index) => (
              <article
                className={pkg.featured ? "package-card package-card--featured" : "package-card"}
                key={`${region}-${pkg.name}`}
                data-reveal="scale"
                data-reveal-delay={String(index)}
                data-cursor={pkg.featured ? "RECOMMENDED" : "QUOTE"}
              >
                <div className="package-card__head">
                  <div className="package-card__topline">
                    <span>{pkg.number} / {isGlobal ? "PACKAGE" : pkg.name.toUpperCase()}</span>
                    {"badge" in pkg && pkg.badge && <span className="package-badge">{pkg.badge}</span>}
                  </div>
                  <h3>{pkg.positioningName ?? pkg.name}</h3>
                  <p className="package-card__tagline">{pkg.tagline}</p>

                  {pkg.bestFor && (
                    <div className="package-context">
                      <p><strong>Best for:</strong> {pkg.bestFor}</p>
                      {pkg.solves && <p><strong>Solves:</strong> {pkg.solves}</p>}
                    </div>
                  )}
                </div>

                <div className="package-card__group">
                  <h4>{isGlobal ? "SETUP & LAUNCH" : "ONE-TIME SETUP & LAUNCH"}</h4>
                  <ul>
                    {pkg.setup.map((item) => (
                      <li key={item}><Check size={14} strokeWidth={2.5} /> <span>{item}</span></li>
                    ))}
                  </ul>
                </div>

                <div className="package-card__group">
                  <h4>{isGlobal ? "MONTHLY RETAINER" : "MONTHLY SUBSCRIPTION"}</h4>
                  <ul>
                    {pkg.monthly.map((item) => (
                      <li key={item}><Check size={14} strokeWidth={2.5} /> <span>{item}</span></li>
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
                    href={
                      isGlobal
                        ? pkg.quoteUrl
                        : `https://wa.me/919150890205?text=${encodeURIComponent(`Hi ORU BOX by BUILDICY, I'd like a quote for the ${pkg.name} (${pkg.positioningName ?? pkg.name}) package.`)}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {isGlobal ? "GET QUOTE" : `ENQUIRE · ${pkg.name.toUpperCase()}`} <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="package-custom" data-reveal="scale">
            <div className="package-custom__copy">
              <span className="package-custom__eyebrow">04 / {region === "global" ? "CUSTOM" : "CUSTOMISED PACKAGE"}</span>
              <h3>NEED A CUSTOM SCOPE?</h3>
              <p>
                {region === "global"
                  ? "Tailored website development, custom content requirements, advanced AI integrations, and bespoke digital solutions."
                  : "Priority industries plus custom businesses — mix and match website pages, Reels, SEO, ads management, and automation to fit your goals."}
              </p>
            </div>
            <MagneticWrap strength={0.22}>
              <a
                className="button button--black package-custom__cta"
                href={`https://wa.me/919150890205?text=Hi%20${encodeURIComponent(brandLabel)}%20by%20BUILDICY%2C%20I%27d%20like%20to%20discuss%20a%20custom%20package%20for%20my%20business.`}
                target="_blank"
                rel="noreferrer"
                data-cursor="CHAT"
              >
                {isGlobal ? "GET CUSTOM QUOTE" : "DISCUSS REQUIREMENTS"} <ArrowUpRight size={17} />
              </a>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {!isGlobal && <OruboxReportingSection />}

      <section className="faq-section" id="faq" aria-labelledby="faq-heading">
        <div className="section-shell">
          <div className="faq-minimal">
            <div className="faq-minimal__intro" data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> FAQ</p>
              <h2 id="faq-heading">CLEAR<br /><span>ANSWERS.</span></h2>
              <p className="faq-minimal__sub">
                {isGlobal
                  ? "Quick answers on ONEBOX’s outsourced digital team, three pillars, and monthly partnership model."
                  : "Quick answers on ORU BOX’s digital services for Indian businesses, INR packages, and growth pillars."}
              </p>
            </div>

            <div className="faq-list" data-reveal>
              {activeFaqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary className="faq-item__q">
                    <span>{item.q}</span>
                    <span className="faq-item__plus" aria-hidden="true">+</span>
                  </summary>
                  <p className="faq-item__a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="faq-meta-strip" data-reveal>
            <p className="faq-meta-line">
              <strong>Capabilities</strong>
              {activeCapabilities.join(" · ")}
            </p>
            <p className="faq-meta-line">
              <strong>{isGlobal ? "Industries" : "Priority Industries & Custom"}</strong>
              {activeIndustries.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      <section className={christmasMode ? "final-cta final-cta--xmas final-cta--minimal" : "final-cta final-cta--minimal"} id="final-cta">
        {christmasMode ? (
          <>
            <FooterCornerLights />
            <div className="final-cta__tree-wrap" aria-hidden="true">
              <div className="final-cta__tree-aura" />
              <img
                src="/images/footer-xmas-tree.webp"
                alt=""
                width={599}
                height={660}
                className="final-cta__tree-img"
                loading="lazy"
                decoding="async"
              />
              <span className="final-cta__star-spark" />
            </div>
            <div className="final-cta__floor-glow" aria-hidden="true" />
          </>
        ) : (
          <div className="ambient-orb ambient-orb--amber" style={{ right: "8%", bottom: "8%" }} aria-hidden="true" />
        )}
        <CursorAura color="amber" />
        <div className="final-cta__inner" data-reveal="scale">
          <p className="eyebrow">
            <span className={christmasMode ? "eyebrow__dot eyebrow__dot--gold" : "eyebrow__dot eyebrow__dot--pink"} />{" "}
            {isGlobal ? "ONEBOX BY BUILDICY" : "ORU BOX BY BUILDICY"}
          </p>
          {christmasMode ? (
            <h2 className="final-cta__title--xmas final-cta__title--short">
              READY TO <span className="final-cta__accent-xmas">GROW</span><span className="final-cta__period-xmas">?</span>
            </h2>
          ) : (
            <h2 className="final-cta__title--short">
              READY TO <span>GROW</span><span className="final-cta__period">?</span>
            </h2>
          )}
          <div className="final-cta__bottom">
            <p className={christmasMode ? "final-cta__sub-xmas" : undefined}>
              {isGlobal ? "One dedicated team. Start today." : "One team for web, content & enquiries."}
            </p>
            <div className="final-cta__actions">
              <MagneticWrap>
                <a
                  className={christmasMode ? "button button--footer-gold" : "button button--pink"}
                  href="tel:+919150890205"
                  data-cursor="CALL"
                >
                  <Phone size={16} /> 9150890205
                </a>
              </MagneticWrap>
              <MagneticWrap strength={0.22}>
                <a
                  className={christmasMode ? "button button--footer-whatsapp" : "button button--outline-light"}
                  href={`https://wa.me/919150890205?text=Hi%20${encodeURIComponent(brandLabel)}%20by%20BUILDICY%2C%20I%27d%20like%20to%20talk%20to%20your%20team.`}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CHAT"
                >
                  <MessageCircle size={16} /> WHATSAPP <ArrowUpRight size={15} />
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      <footer className={christmasMode ? "site-footer site-footer--xmas site-footer--minimal" : "site-footer site-footer--minimal"}>
        <a className="brand-lockup-link" href="#top" aria-label={`${brandLabel} by BUILDICY, back to top`}>
          <BrandLockup
            region={region}
            iconSrc={logoIconSrc}
            wordmarkSrc={logoWordmarkSrc}
            className="brand-lockup--dark brand-lockup--footer"
          />
        </a>
        <a className="footer-phone-inline" href="tel:+919150890205">
          <Phone size={13} /> +91 91508 90205
        </a>
        <a className="footer-up" href="#top">TOP <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}
