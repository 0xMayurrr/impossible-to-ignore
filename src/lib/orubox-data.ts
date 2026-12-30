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
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Starter%20package%20(%E2%82%B917%2C999%20setup%20%2B%20%E2%82%B98%2C999%2Fmo).",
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
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Growth%20package%20(%E2%82%B923%2C999%20setup%20%2B%20%E2%82%B911%2C999%2Fmo).",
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
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Pro%20package%20(%E2%82%B927%2C999%20setup%20%2B%20%E2%82%B913%2C999%2Fmo).",
  },
];

export const ORUBOX_SCOPE_NOTES = [
  { label: "One-time setup fee", value: "Paid once for website build, initial SEO, GBP/social setup, and chatbot configuration." },
  { label: "Monthly subscription", value: "Recurring fee covering ongoing Reels, page management, SEO, chatbot maintenance, and website edits." },
  { label: "Advertising budget", value: "Ad spend paid to Meta/Google is separate from the management fee and funded directly by your business." },
  { label: "Excluded services", value: "Paid ad spend, Year 2+ domain/hosting renewals, additional pages beyond plan scope, and third-party paid tools/APIs are billed separately." },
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
    orubox: "Clear one-time setup fee + predictable monthly subscription in INR",
  },
] as const;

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
    q: "What is ORU BOX?",
    a: "ORU BOX by BUILDICY is an integrated digital growth subscription for businesses in India. Instead of hiring separate freelancers or agencies for your website, Instagram Reels, social media, SEO, ads management, and enquiry chatbots, you get one coordinated team managing your digital presence under one clear subscription.",
  },
  {
    q: "Why choose a subscription instead of hiring multiple freelancers?",
    a: "Managing separate web developers, editors, SEO specialists, and ad managers takes time and often leads to disconnected branding and missed enquiries. With ORU BOX, one point of contact coordinates your website updates, monthly content, local visibility, and enquiry tools on a predictable monthly schedule.",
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
    a: "No. Advertising spend paid directly to platforms like Meta or Google is separate from your ORU BOX management fee. Growth and Pro include campaign boosting and ads management, while Starter includes 1 Free Reel Views Boost. Your ad budget is decided and funded separately by your business.",
  },
  {
    q: "Is website maintenance included?",
    a: "Yes. Every ORU BOX subscription includes ongoing website edits each month — 1 edit/month on Starter, 2 edits/month on Growth, and 4 edits/month on Pro — along with chatbot maintenance so your site stays current as your business updates.",
  },
  {
    q: "Can I upgrade my package?",
    a: "Yes. You can start with Starter (Digital Foundation) and discuss upgrading to Growth or Pro as your content, SEO, or enquiry needs grow. Talk to our team on WhatsApp or phone and we will review the difference in scope before making any change.",
  },
  {
    q: "Can I request custom services?",
    a: "Yes. If you need extra website pages, a custom e-commerce flow, specific content volume, or additional integrations beyond the three standard tiers, we offer a customised package scope. Share your requirements through the enquiry form or WhatsApp for a tailored quote.",
  },
  {
    q: "How does onboarding work?",
    a: "Start by booking a free consultation or messaging our team with your business details and goals. We review your current website and social presence, confirm the right package scope, gather your brand assets and business information, and then begin your setup phase followed by your monthly execution cycle.",
  },
  {
    q: "Is ORU BOX suitable for small businesses?",
    a: "Yes. ORU BOX is specifically built for Indian startups, SMEs, and growing local businesses that want professional digital execution without building an in-house team or paying enterprise agency retainers. Starter (Digital Foundation) is designed to help smaller businesses launch with a strong foundation.",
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
