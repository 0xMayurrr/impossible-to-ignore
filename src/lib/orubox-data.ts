export interface OruboxPackage {
  id: "starter" | "growth" | "pro";
  number: string;
  tierLabel: string;
  name: string;
  positioningName: string;
  tagline: string;
  bestFor: string;
  solves: string;
  ongoingValue: string;
  setupFee: string;
  monthlyFee: string;
  christmasOffer: string;
  featured: boolean;
  badge?: string;
  setup: readonly string[];
  monthly: readonly string[];
  quoteUrl: string;
}

export const WHATSAPP_NUMBER = "919150890205";
export const CONTACT_PHONE_DISPLAY = "+91 91508 90205";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Single source of truth for ORU BOX (India) packages.
 * Prices and deliverables strictly match the existing production packages.
 */
export const ORUBOX_PACKAGES: readonly OruboxPackage[] = [
  {
    id: "starter",
    number: "01",
    tierLabel: "STARTER",
    name: "Starter",
    positioningName: "Digital Foundation",
    tagline: "Foundation & social launch for growing businesses.",
    bestFor: "Small businesses, local shops & startups.",
    solves: "No website, weak Google visibility & slow replies.",
    ongoingValue: "Monthly Reels, local SEO, chatbot & 1 site edit.",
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
      "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Starter%20package%20(%E2%82%B917%2C999%20setup%20%2B%20%E2%82%B98%2C999%2Fmo).",
  },
  {
    id: "growth",
    number: "02",
    tierLabel: "GROWTH",
    name: "Growth",
    positioningName: "Digital Growth",
    tagline: "Website, Reels, SEO & ads managed as one.",
    bestFor: "Growing SMEs, restaurants, boutiques & real estate.",
    solves: "Juggling freelancers & missed WhatsApp leads.",
    ongoingValue: "8 Reels, ads mgmt, 2 blogs, bot & 2 site edits/mo.",
    setupFee: "₹23,999",
    monthlyFee: "₹11,999",
    christmasOffer: "+2 Free Reel Boosts & 7-Day Priority Launch",
    featured: true,
    badge: "RECOMMENDED · MOST POPULAR",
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
      "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Growth%20package%20(%E2%82%B923%2C999%20setup%20%2B%20%E2%82%B911%2C999%2Fmo).",
  },
  {
    id: "pro",
    number: "03",
    tierLabel: "PRO",
    name: "Pro",
    positioningName: "Digital Scale",
    tagline: "Complete web, content, branding & SEO plan.",
    bestFor: "Established brands, B2B & multi-location teams.",
    solves: "High content demand, lost leads & no reporting.",
    ongoingValue: "12 Reels, full SEO, ads, report & 4 site edits/mo.",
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
      "https://wa.me/919150890205?text=Hi%20ONEBOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Pro%20package%20(%E2%82%B927%2C999%20setup%20%2B%20%E2%82%B913%2C999%2Fmo).",
  },
];

export const ONEBOX_GLOBAL_PACKAGES: readonly OruboxPackage[] = [
  {
    id: "starter",
    number: "01",
    tierLabel: "STARTER",
    name: "Starter",
    positioningName: "Digital Foundation",
    tagline: "Foundation & social upkeep for growing businesses.",
    bestFor: "Small businesses, consultants & early-stage brands.",
    solves: "No website, weak search visibility & inconsistent posts.",
    ongoingValue: "4 Reels, 2 platforms & basic SEO upkeep monthly.",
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
    id: "growth",
    number: "02",
    tierLabel: "GROWTH",
    name: "Growth",
    positioningName: "Digital Growth",
    tagline: "Website, Reels, SEO & lead capture managed as one.",
    bestFor: "Growing SMEs, agencies & service businesses.",
    solves: "Juggling freelancers & missed WhatsApp enquiries.",
    ongoingValue: "8 Reels, 3 platforms, SEO & chatbot upkeep monthly.",
    setupFee: "$699",
    monthlyFee: "$199",
    christmasOffer: "+2 Free Reel Boosts & 7-Day Priority Launch",
    featured: true,
    badge: "RECOMMENDED · FLAGSHIP",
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
    id: "pro",
    number: "03",
    tierLabel: "PRO",
    name: "Pro",
    positioningName: "Digital Scale",
    tagline: "Full web, content, SEO & automation partnership.",
    bestFor: "Established brands & multi-market teams.",
    solves: "High content demand & manual enquiry workflows.",
    ongoingValue: "12 Reels, 4 platforms, SEO & automation upkeep.",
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
];

export const ORUBOX_SCOPE_NOTES = [
  { label: "One-time setup fee", value: "Paid once for website build, initial SEO, GBP/social setup, and chatbot configuration." },
  { label: "Monthly subscription", value: "Recurring fee covering ongoing Reels, page management, SEO, chatbot maintenance, and website edits." },
  { label: "Advertising budget", value: "You fix your ad budget and pay Meta directly. Our team runs and manages the Meta Ads campaigns." },
  { label: "Excluded services", value: "Direct Meta ad spend, Year 2+ domain/hosting renewals, and extra pages beyond plan scope are billed separately." },
] as const;

export const ONEBOX_GLOBAL_SCOPE_NOTES = [
  { label: "One-time setup fee", value: "Paid once for website build, initial SEO, and agreed chatbot/automation setup." },
  { label: "Monthly subscription", value: "Recurring fee covering ongoing Reels editing, social media management, SEO, and upkeep." },
  { label: "Reels & videography", value: "Reels are edited using client-provided footage. Local on-site videography is charged separately." },
  { label: "Advertising budget", value: "You fix your ad budget and pay Meta directly. Ad spend is separate from the subscription fee." },
] as const;

export const ORUBOX_COMPARISON_ROWS: readonly {
  feature: string;
  starter: string;
  growth: string;
  pro: string;
}[] = [
  { feature: "Setup Fee (One-Time)", starter: "₹17,999", growth: "₹23,999", pro: "₹27,999" },
  { feature: "Monthly Subscription", starter: "₹8,999 / mo", growth: "₹11,999 / mo", pro: "₹13,999 / mo" },
  { feature: "Custom Website Pages", starter: "5 pages", growth: "8 pages", pro: "12+ pages" },
  { feature: "Domain + Hosting", starter: "Year 1 included", growth: "Year 1 included", pro: "Year 1 included" },
  { feature: "Chatbot & Lead Capture", starter: "FAQ chatbot", growth: "WhatsApp chatbot", pro: "WhatsApp bot + lead capture" },
  { feature: "Google Business Profile", starter: "Basic setup", growth: "Full setup", pro: "Full setup" },
  { feature: "Branding Kit", starter: "Not included", growth: "Not included", pro: "Included" },
  { feature: "SEO & Blogs", starter: "Basic local SEO", growth: "Local SEO + 2 blogs/mo", pro: "Full SEO + 4 blogs/mo" },
  { feature: "Instagram Reels (shoot, edit, post)", starter: "4 / month", growth: "8 / month", pro: "12 / month" },
  { feature: "Boosting & Ads Management", starter: "1 Free Reel Views Boost", growth: "Management included*", pro: "Management included*" },
  { feature: "Monthly Performance Report", starter: "Not included", growth: "Not included", pro: "Included" },
  { feature: "Website Edits", starter: "1 / month", growth: "2 / month", pro: "4 / month" },
];

export const ONEBOX_GLOBAL_COMPARISON_ROWS: readonly {
  feature: string;
  starter: string;
  growth: string;
  pro: string;
}[] = [
  { feature: "Setup Fee (One-Time)", starter: "$399", growth: "$699", pro: "$1,999" },
  { feature: "Monthly Subscription", starter: "$149 / mo", growth: "$199 / mo", pro: "$299 / mo" },
  { feature: "Business Website", starter: "5 pages", growth: "8 pages", pro: "12+ pages" },
  { feature: "Chatbot & Automation", starter: "Not included", growth: "WhatsApp chatbot + lead capture", pro: "AI chatbot + agreed workflows" },
  { feature: "SEO Setup & Upkeep", starter: "Basic SEO", growth: "Standard SEO", pro: "Advanced SEO" },
  { feature: "Monthly Reels*", starter: "4 / month", growth: "8 / month", pro: "12 / month" },
  { feature: "Social Media Management", starter: "Up to 2 platforms", growth: "Up to 3 platforms", pro: "Up to 4 platforms" },
  { feature: "Ongoing Upkeep", starter: "Basic SEO upkeep", growth: "SEO & chatbot upkeep", pro: "SEO & automation upkeep" },
];

export interface OruboxIndustry {
  id: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: readonly string[];
  recommendedTier: string;
  exampleNote?: string;
}

export const ORUBOX_INDUSTRIES: readonly OruboxIndustry[] = [
  {
    id: "restaurants",
    name: "Restaurants & Cafes",
    tagline: "Turn local searches and scrolls into table visits.",
    description:
      "Menu-forward websites, short-form food Reels, Google Business Profile visibility, and direct WhatsApp enquiries that make ordering or booking effortless.",
    deliverables: ["Website & menu presentation", "Reels production", "Google visibility", "WhatsApp enquiries"],
    recommendedTier: "Growth — Digital Growth",
    exampleNote: "Similar to our work for K Ramen & Ghost Noodle",
  },
  {
    id: "real-estate",
    name: "Real Estate Businesses",
    tagline: "Showcase projects clearly and capture buyer enquiries.",
    description:
      "Dedicated project websites and landing pages paired with short-form property Reels, lead capture setups, and WhatsApp enquiry flows for faster follow-ups.",
    deliverables: ["Property landing pages", "Project Reels", "Lead capture", "Enquiry automation"],
    recommendedTier: "Pro — Digital Scale",
    exampleNote: "Similar to our work for Lotus Grand Projects",
  },
  {
    id: "fashion",
    name: "Fashion & Boutiques",
    tagline: "Keep collections fresh across web and Instagram.",
    description:
      "Clean online storefronts, consistent product and styling Reels, active Instagram page management, and ad campaign support to drive enquiries and orders.",
    deliverables: ["Storefront / website", "Collection Reels", "Social management", "Boosting & ads management"],
    recommendedTier: "Growth — Digital Growth",
    exampleNote: "Similar to our work for KindredWear & ChicLove Fashion",
  },
  {
    id: "education",
    name: "Educational Institutions",
    tagline: "Build parent trust and stay active every term.",
    description:
      "Structured institutional websites, event and campus highlight Reels, local search visibility, and quick enquiry handling for admissions seasons.",
    deliverables: ["Business / campus website", "Event & campus Reels", "Local SEO & GBP", "FAQ / WhatsApp enquiry bot"],
    recommendedTier: "Growth — Digital Growth",
    exampleNote: "Similar to our work for Brindhavan Vidyalaya",
  },
  {
    id: "manufacturing",
    name: "Manufacturing Companies",
    tagline: "Look established online and attract B2B enquiries.",
    description:
      "Clear product presentation websites, SEO foundations for buyer discovery, branding consistency, and structured enquiry capture built for B2B conversations.",
    deliverables: ["Product presentation site", "Business website", "SEO foundations", "B2B enquiry systems"],
    recommendedTier: "Pro — Digital Scale",
    exampleNote: "Similar to our work for RS Technologies",
  },
  {
    id: "hospitality",
    name: "Hospitality Businesses",
    tagline: "Give guests confidence before they book.",
    description:
      "Mobile-first stay and experience websites, visual storytelling Reels, Google Business Profile optimisation, and instant WhatsApp guest enquiry support.",
    deliverables: ["Booking-ready website", "Experience Reels", "Google visibility", "WhatsApp guest enquiries"],
    recommendedTier: "Growth — Digital Growth",
    exampleNote: "Similar to our work for VibeStay",
  },
];

export const ORUBOX_DIFFERENTIATION_ROWS = [
  {
    dimension: "Team Structure",
    freelancers: "3–5 separate freelancers (web, video, SEO, ads, chatbot)",
    orubox: "One integrated digital growth team working together",
  },
  {
    dimension: "Capabilities",
    freelancers: "Siloed skills that rarely connect website to marketing",
    orubox: "Website, content, Reels, SEO, ads management & chatbots under one plan",
  },
  {
    dimension: "Monthly Execution",
    freelancers: "Inconsistent schedules and constant follow-up chasing",
    orubox: "Reliable monthly rhythm for Reels, posting, SEO & website edits",
  },
  {
    dimension: "Website & Marketing",
    freelancers: "Website goes stale while social and ads run separately",
    orubox: "Connected website updates, content, search & enquiry handling",
  },
  {
    dimension: "Communication",
    freelancers: "Multiple WhatsApp groups, handoffs, and blame loops",
    orubox: "One dedicated point of contact who understands your business",
  },
  {
    dimension: "Pricing Predictability",
    freelancers: "Unpredictable per-task invoices and surprise retainers",
    orubox: "Clear one-time setup fee + predictable monthly subscription",
  },
] as const;

export const ONEBOX_GLOBAL_FAQS: readonly { q: string; a: string }[] = [
  {
    q: "What is ONEBOX?",
    a: "ONEBOX by BUILDICY is an integrated digital growth subscription for international businesses. Instead of hiring separate freelancers for your website, Reels, social media, SEO, and chatbots, you get one dedicated team working under one monthly subscription.",
  },
  {
    q: "Why choose a subscription instead of hiring multiple freelancers?",
    a: "Managing separate developers, editors, SEO specialists, and social managers slows execution and disconnects your brand. ONEBOX gives you one point of contact and a consistent monthly rhythm across channels.",
  },
  {
    q: "What is included in the setup fee?",
    a: "The one-time setup fee covers your business website build (5 pages on Starter, 8 on Growth, 12+ on Pro), initial SEO setup, plus WhatsApp chatbot and basic lead capture on Growth, or an AI chatbot and agreed automation workflows on Pro.",
  },
  {
    q: "What is included in the monthly subscription?",
    a: "Your recurring subscription covers monthly Reels editing (4 on Starter, 8 on Growth, 12 on Pro), social media management (up to 2, 3, or 4 platforms), and ongoing SEO, chatbot, or automation upkeep matching your tier.",
  },
  {
    q: "How does Reels production work for international clients?",
    a: "Monthly Reels are edited using client-provided footage and published across your managed social platforms. Local on-site videography is charged separately whenever required.",
  },
  {
    q: "Is advertising spend included?",
    a: "No. You fix your own ad budget and pay Meta directly — ad spend is separate from your ONEBOX subscription fee. Our team sets up and runs Meta Ads campaigns based on your agreed scope.",
  },
  {
    q: "Can I upgrade my package?",
    a: "Yes. You can start with Starter (Digital Foundation) and upgrade to Growth or Pro as your content, platform, or automation needs expand. Message our team on WhatsApp to adjust your scope.",
  },
  {
    q: "Can I request custom services?",
    a: "Yes. Tailored website development, extra pages, custom content volume, and bespoke AI or automation workflows are available as a custom quote.",
  },
  {
    q: "How does onboarding work?",
    a: "Message our team with your business details and goals. We review your current website and social presence, confirm your package scope, gather brand assets and footage, and kick off setup followed by your monthly execution cycle.",
  },
  {
    q: "Who is ONEBOX designed for?",
    a: "ONEBOX is built for growing businesses worldwide — from real estate agencies and hospitality brands to service companies and SMEs — that want one reliable digital department without building an in-house team.",
  },
];

export const ORUBOX_REPORTING_METRICS = [
  {
    label: "Website Visitors",
    detail: "Track how many people discover and browse your site over time (when analytics is connected).",
    availability: "Analytics setup",
  },
  {
    label: "WhatsApp Clicks",
    detail: "Measure direct click-to-chat actions from your website buttons and campaigns.",
    availability: "Growth & Pro",
  },
  {
    label: "Enquiry Submissions",
    detail: "Count inbound enquiries captured through website forms and chatbot flows.",
    availability: "Pro (lead capture)",
  },
  {
    label: "Instagram Reach",
    detail: "Monitor how many unique accounts see your Reels and social posts each month.",
    availability: "Pro monthly report",
  },
  {
    label: "Social Engagement",
    detail: "Review likes, shares, saves, comments, and interactions on published content.",
    availability: "Pro monthly report",
  },
  {
    label: "Advertising Performance",
    detail: "Summary of campaign spend, reach, clicks, and enquiries for managed ad campaigns.",
    availability: "Pro monthly report",
  },
] as const;

export const ORUBOX_FAQS: readonly { q: string; a: string }[] = [
  {
    q: "What is ONEBOX?",
    a: "ONEBOX by BUILDICY is an integrated digital growth subscription for businesses in India and worldwide. Instead of hiring separate freelancers or agencies for your website, Instagram Reels, social media, SEO, ads management, and enquiry chatbots, you get one coordinated team managing your digital presence under one clear subscription.",
  },
  {
    q: "Why choose a subscription instead of hiring multiple freelancers?",
    a: "Managing separate web developers, editors, SEO specialists, and ad managers takes time and often leads to disconnected branding and missed enquiries. With ONEBOX, one point of contact coordinates your website updates, monthly content, local visibility, and enquiry tools on a predictable monthly schedule.",
  },
  {
    q: "What is included in the setup fee?",
    a: "The one-time setup fee covers your custom website build (5 pages on Starter, 8 on Growth, 12+ on Pro), domain and hosting for Year 1, Google Business Profile and social profile setup, foundational SEO setup (keywords, on-page, speed), and chatbot setup (FAQ bot on Starter, WhatsApp bot on Growth, WhatsApp bot + lead capture on Pro). Pro also includes a branding kit.",
  },
  {
    q: "What is included in the monthly subscription?",
    a: "Your monthly fee covers ongoing execution: Instagram Reels (4 on Starter, 8 on Growth, 12 on Pro — shoot, edit, and post), posting and page management, SEO (plus 2 blogs/month on Growth and 4 on Pro), chatbot maintenance, and monthly website edits (1, 2, or 4 edits respectively). Growth and Pro include boosting/ads management; Pro also includes a monthly performance report.",
  },
  {
    q: "Is advertising spend included?",
    a: "No. You fix your own ad budget and pay Meta directly. Our team sets up, runs, and manages the Meta Ads campaigns (included in Growth and Pro; Starter includes 1 Free Reel Views Boost).",
  },
  {
    q: "Is website maintenance included?",
    a: "Yes. Every ONEBOX subscription includes ongoing website edits each month — 1 edit/month on Starter, 2 edits/month on Growth, and 4 edits/month on Pro — along with chatbot maintenance so your site stays current as your business updates.",
  },
  {
    q: "Can I upgrade my package?",
    a: "Yes. You can start with Starter (Digital Foundation) and discuss upgrading to Growth or Pro as your content, SEO, or enquiry needs grow. Talk to our team on WhatsApp or phone and we will review the difference in scope before making any change.",
  },
  {
    q: "Can I request custom services?",
    a: "Yes. If you need extra website pages, a custom e-commerce flow, specific content volume, or additional integrations beyond the three standard tiers, we offer a customised package scope. Message our team on WhatsApp for a tailored quote.",
  },
  {
    q: "How does onboarding work?",
    a: "Start by booking a free consultation or messaging our team with your business details and goals. We review your current website and social presence, confirm the right package scope, gather your brand assets and business information, and then begin your setup phase followed by your monthly execution cycle.",
  },
  {
    q: "Is ONEBOX suitable for small businesses?",
    a: "Yes. ONEBOX is specifically built for startups, SMEs, and growing businesses that want professional digital execution without building an in-house team or paying enterprise agency retainers. Starter (Digital Foundation) is designed to help smaller businesses launch with a strong foundation.",
  },
];

export const ORUBOX_PRIORITY_INDUSTRIES = [
  "Restaurants & Cafes",
  "Real Estate",
  "Fashion & Boutiques",
  "Educational Institutions",
  "Manufacturing",
  "Hospitality",
  "Custom Businesses",
] as const;

export const ORUBOX_REQUIREMENT_OPTIONS = [
  "Website & Landing Pages",
  "Social Media & Reels",
  "SEO & Google Business Profile",
  "WhatsApp Chatbot / Lead Capture",
  "Advertising Campaign Management",
  "Branding & Creative Services",
  "Complete Digital Growth Subscription",
] as const;

export const ORUBOX_PACKAGE_OPTIONS = [
  "Starter — Digital Foundation (₹17,999 setup + ₹8,999/mo)",
  "Growth — Digital Growth (₹23,999 setup + ₹11,999/mo)",
  "Pro — Digital Scale (₹27,999 setup + ₹13,999/mo)",
  "Custom Scope / Not sure yet",
] as const;
