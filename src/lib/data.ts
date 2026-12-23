export const site = {
  name: "Anubhav Singh",
  firstName: "Anubhav",
  lastName: "Singh",
  initials: "AS",
  role: "Frontend Developer",
  tagline:
    "Frontend developer with 4+ years shipping React and Next.js commerce storefronts. I make pages fast, build component systems teams reuse, and own features end to end.",
  availability: "Open to work · Immediate joiner · On-site · Hybrid · Remote",
  email: "singhanubhav1958@gmail.com",
  location: "Surat, Gujarat, India",
  shortLocation: "Surat, India",
  github: "https://github.com/Anu7891",
  githubHandle: "@Anu7891",
  // This site's own code. Powers the source links and Inspect mode.
  repo: "https://github.com/Anu7891/anubhav-singh-porfolio",
  linkedin: "https://www.linkedin.com/in/anubhav-singh-50a197191",
  linkedinHandle: "/in/anubhav-singh-50a197191",
  resumeUrl: "/resume.pdf",
  // Flip to true to show the "Side builds" section (and its mentions) again.
  showSideBuilds: true,
  // Paste your Calendly / Cal.com link here (e.g. "https://calendly.com/you/30min").
  // Empty = the "Book a call" button opens a pre-filled email instead.
  bookingUrl: "",
  meetingLength: "30-min",
  timezone: "IST (UTC+5:30)",
  heroChips: ["React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "Node.js", "Typesense"],
};

export const about = {
  headline: ["What I", "do."],
  body: "I'm a frontend developer who spent 4+ years at 3Embed Software Technologies (Oct 2022 – Dec 2026) building production commerce platforms — an e-commerce marketplace with shoppable social video, a social + live-selling marketplace and B2B gifting — with React, Next.js and TypeScript. I focus on performance and SEO, build reusable component systems, review pull requests, and work AI-first with Claude Code, Cursor Agent and Grok bot — so features ship faster without dropping code quality.",
  intro: [
    "I'm a frontend developer with 4+ years building production commerce platforms with React, Next.js and TypeScript — an e-commerce marketplace with shoppable social video, a social + live-selling marketplace and B2B gifting.",
    "I care about fast pages, clean reusable components and code my team can review easily. I work AI-first with Claude Code, Cursor Agent and Grok bot, so features ship faster without dropping quality.",
  ],
  facts: [
    { label: "Experience", value: "4+ years" },
    { label: "Storefronts shipped", value: "6 production" },
    { label: "Last role", value: "3Embed Software Technologies Pvt. Ltd." },
    { label: "Based in", value: "Surat, India" },
  ],
  cards: [
    { icon: "gauge", title: "Performance", sub: "Core Web Vitals, lazy loading, ISR and caching for fast storefronts." },
    { icon: "search", title: "SEO", sub: "SSR/SSG, structured data and sitemaps so product pages rank." },
    { icon: "layers", title: "Reusable UI", sub: "Component libraries and page-builder sections teams reuse." },
    { icon: "cart", title: "Commerce & real-time", sub: "Payments, instant search, live video and WebSockets." },
  ],
};

/* ---- Key achievements (kept honest — drawn from real project work) ---- */
export const achievements = [
  "Contributed to 6 production storefronts at 3Embed — a live e-commerce marketplace, social + live commerce and B2B gifting — each its own Next.js, React and Redux platform.",
  "Owned the Social feed on the TrulyFree marketplace — shoppable video reels with HLS playback, comments, follows and post creation.",
  "Built reusable page-builder sections so marketing teams change live pages without a code release, covered by Jest + React Testing Library tests.",
  "Integrated payments (Stripe, Razorpay, Spreedly, Apple Pay, Google Pay) and instant search (Algolia, Typesense) into production storefronts.",
  "Reviewed and merged team pull requests on Bitbucket, following a dev-first QA flow before production releases.",
  "Delivered features ~50% faster by working AI-first with Claude Code, Cursor Agent, Grok bot and a Slack-based coding agent that edits the codebase and raises PRs.",
];

export const experience = [
  {
    company: "3Embed Software Technologies Pvt. Ltd.",
    short: "3E",
    kind: "Full-time",
    role: "Frontend Web Developer",
    period: "Oct 2022 — Dec 2026",
    location: "Surat · On-site",
    // **text** is shown in bold so the key skills and numbers stand out when skimming.
    points: [
      "Cut Qykly's landing-page LCP by **~80% (5s → 1s in Lighthouse)** by moving a Puck-built page to **Next.js static generation and ISR**, so it is served from cache and still editable without a release.",
      "Delivered **6 production commerce storefronts** (e-commerce, social + live commerce, B2B gifting) — PLP, PDP, cart and checkout — as **responsive, mobile-first, cross-browser UIs** in **React, Next.js and TypeScript**.",
      "Cut page-launch time **from days to hours** by architecting a **reusable component library and page-builder** that lets marketing launch live pages without a code release.",
      "Owned key workflows **end to end** — TrulyFree's social feed, shoppable videos, SEO-ready listing pages and affiliate portal, and Qykly's product-customization and hamper-building flows.",
      "Integrated **REST/GraphQL** APIs, **Stripe, Razorpay, Spreedly**, **Algolia and Typesense** search, and **LiveKit, MQTT and WebSockets** for secure payments, fast search and real-time shopping.",
      "Kept quality high with **Jest and React Testing Library** unit tests, **code reviews** and **Sentry** monitoring; worked **AI-first** (Claude Code, Cursor) with every AI change reviewed, and **mentored a junior developer**.",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Core Web Vitals", "SSR / SSG / ISR", "Redux Toolkit", "REST / GraphQL", "Jest + RTL", "Tailwind CSS", "Stripe", "Algolia", "LiveKit"],
  },
  {
    company: "Self-learning · Family business",
    short: "SL",
    kind: "Career break",
    role: "Learning frontend development",
    period: "Sep 2020 — Sep 2022",
    location: "India · Self-paced",
    points: [
      "Used the COVID-19 period to switch from **mechanical engineering to web development**, teaching myself **JavaScript (ES6+), HTML5, CSS3 and React** from documentation, online courses and hands-on practice.",
      "Supported the **family business** through the pandemic alongside full-time study.",
      "Turned self-study into a career: joined **3Embed as a Frontend Developer in Oct 2022** and completed the **upGrad Full Stack Web Development certification** (Nov 2022).",
    ],
    tech: ["JavaScript", "React", "HTML5", "CSS3", "Git"],
  },
  {
    company: "MGITER, Navsari",
    short: "MG",
    kind: "Education",
    role: "B.E., Mechanical Engineering",
    period: "2016 — 2020",
    location: "Navsari, Gujarat",
    points: [
      "Mahatma Gandhi Institute of Technical Education and Research Center — CGPA **8.69 / 10**.",
      "Certification: **Full Stack Web Development — upGrad** (Nov 2022).",
    ],
    tech: [],
  },
];

/* ---- Skills (comprehensive) ---- */
export const coreSkills = [
  { name: "React.js" },
  { name: "Next.js (App + Pages Router)" },
  { name: "TypeScript" },
  { name: "Redux Toolkit / Saga" },
  { name: "Performance / SEO" },
];

export const skillHighlights = {
  body: "Worked on multi-gateway checkout (Stripe · Razorpay · Spreedly), instant search with Algolia & Typesense, real-time updates over MQTT, LiveKit live shopping, shoppable video reels and Puck-based CMS pages.",
  pills: ["i18n / localization", "Static generation", "Design systems", "Core Web Vitals"],
};

/* The skills hiring managers scan for first — each with one line of proof. */
export const topSkills = [
  { icon: "code", title: "React & Next.js", proof: "4+ years · App & Pages Router · 6 production storefronts" },
  { icon: "rocket", title: "Web performance", proof: "Qykly landing page LCP cut from 5s to 1s with SSG and ISR, measured in Lighthouse" },
  { icon: "data", title: "TypeScript", proof: "Type-safe components, forms (Zod) and API layers across platforms" },
  { icon: "paint", title: "UI architecture", proof: "Reusable component library + page-builder — page launches in hours, not days" },
  { icon: "server", title: "SEO & rendering", proof: "SSR, SSG, ISR, structured data and sitemaps for ranking product pages" },
  { icon: "shield", title: "Quality & testing", proof: "Jest, React Testing Library, code reviews, Sentry · mentored a junior dev" },
];

/* Shown highlighted inside the skill groups below. */
export const keySkills = new Set([
  "React.js", "Next.js (App + Pages Router)", "TypeScript", "JavaScript ES6+", "Redux Toolkit", "Tailwind CSS",
  "Core Web Vitals", "SSR / SSG / ISR", "REST APIs", "GraphQL", "Jest", "React Testing Library", "Stripe", "Algolia",
]);

export const skillCategories = [
  { title: "Frontend & frameworks", icon: "code", pills: ["React.js", "Next.js (App + Pages Router)", "TypeScript", "JavaScript ES6+", "Server Components", "HTML5", "CSS3"] },
  { title: "Performance & SEO", icon: "rocket", pills: ["Core Web Vitals", "Lighthouse", "SSR / SSG / ISR", "Code splitting", "Lazy loading", "Caching", "Structured data"] },
  { title: "State & data", icon: "data", pills: ["Redux Toolkit", "Redux-Saga", "Zustand", "Context API", "TanStack Query", "RxJS", "Zod"] },
  { title: "UI & styling", icon: "paint", pills: ["Tailwind CSS", "Material UI", "Ant Design", "shadcn/ui", "SCSS", "Responsive / mobile-first", "Accessibility (ARIA)", "Framer Motion"] },
  { title: "APIs & real-time", icon: "server", pills: ["REST APIs", "GraphQL", "WebSockets", "MQTT", "LiveKit", "HLS video", "JWT auth"] },
  { title: "Commerce & search", icon: "cart", pills: ["Stripe", "Razorpay", "Spreedly", "Algolia", "Typesense", "Puck CMS", "i18next"] },
  { title: "Testing & delivery", icon: "shield", pills: ["Jest", "React Testing Library", "Sentry", "Git", "CI/CD", "Webpack", "Code review", "Agile / Scrum"] },
  { title: "AI-assisted", icon: "spark", pills: ["Claude Code", "Cursor", "GitHub Copilot", "Grok", "Prompt engineering"] },
];

export type ProjectShot = { label: string; src?: string };

/** Descriptive alt text for project screenshots, read out by screen readers. */
const shotNames: Record<string, string> = {
  homepage: "homepage", listing: "product listing page", plp: "product listing page", product: "product detail page",
  pdp: "product detail page", cart: "shopping cart", checkout: "checkout page", wallet: "wallet and rewards page",
  builder: "build-your-own hamper builder", social: "social feed with shoppable posts", live: "live-selling video stream",
  profile: "store profile page",
};
export const shotAlt = (project: string, label: string) =>
  `Screenshot of the ${project} ${shotNames[label.toLowerCase()] ?? label}`;

export type ProjectOverview = {
  summary: string;
  role: string;
  timeline: string;
  platform: string;
  highlights: string[];
  features: { title: string; body: string }[];
  stack: string[];
  /** One engineering problem told in full: what was wrong, what changed, why, and the result. */
  deepDive?: { title: string; before: string; after: string; metric: string; steps: { title: string; body: string }[] };
};

export type Project = {
  name: string;
  url: string;
  category: string;
  kind: string;
  description: string;
  tech: string[];
  image?: string;
  shots: ProjectShot[];
  tint: "indigo" | "cyan" | "violet";
  /** Rich in-page case study shown in the macOS-style overview modal. */
  overview?: ProjectOverview;
  /** 2–3 short "what I built" lines shown on the card for quick scanning. */
  impact?: string[];
  /** Shows a "Live in production" badge on the card. */
  live?: boolean;
};

const projectList: Project[] = [
  {
    name: "Paris Panini",
    url: "https://parispanniblr.newkommerce.com/",
    category: "Food commerce",
    kind: "NewKommerce",
    description:
      "A London-based food-ordering storefront serving authentic British cuisine, built on the NewKommerce platform — a Puck-driven homepage, Typesense-powered menu filtering, add-to-cart, product offers, dual-gateway checkout (Stripe + Razorpay) and real-time order updates over MQTT, on a fast, SEO-friendly Next.js front end.",
    tech: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Typesense", "Stripe", "Razorpay", "Puck", "MQTT", "Tailwind CSS"],
    image: "/projects/paris-home.webp",
    shots: [
      { label: "listing", src: "/projects/paris-listing.webp" },
      { label: "product", src: "/projects/paris-product.webp" },
      { label: "cart", src: "/projects/paris-cart.webp" },
      { label: "wallet", src: "/projects/paris-wallet.webp" },
    ],
    tint: "indigo",
    overview: {
      summary:
        "A London-based food-ordering storefront serving authentic British cuisine, built on the NewKommerce platform. As part of a 3-person frontend team I built the Puck-driven homepage and About page, Typesense filtering on the product listing, the add-to-cart flow and product offers, dual-gateway checkout with Stripe and Razorpay, and real-time order-status updates over MQTT.",
      role: "Frontend Developer · 3-person frontend team",
      timeline: "2024 · 3Embed (NewKommerce)",
      platform: "NewKommerce",
      highlights: [
        "Puck-driven homepage and About page — reusable blocks the content team edits without code.",
        "Typesense instant, typo-tolerant filtering on the menu/product listing.",
        "Add-to-cart flow and product offers/discounts on a shared Redux cart layer.",
        "Dual-gateway checkout (Stripe global + Razorpay India UPI) with real-time order status over MQTT.",
      ],
      features: [
        { title: "Homepage (Puck)", body: "Visual page builder with reusable blocks — content editable without code, SSG + ISR for speed and SEO." },
        { title: "Menu & filters", body: "Typesense-powered instant, typo-tolerant filtering across categories, price and attributes." },
        { title: "Cart & offers", body: "Add-to-cart with quantity/variants and product offers applied through a shared Redux slice." },
        { title: "Checkout & real-time", body: "Stripe + Razorpay payments, with live order-status updates pushed over MQTT." },
      ],
      stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Typesense", "Stripe", "Razorpay", "Puck", "MQTT", "Tailwind CSS", "SSG / ISR"],
    },
  },
  {
    name: "Qykly",
    url: "https://qykly.com/en/hamper",
    live: true,
    category: "B2B commerce",
    kind: "corporate gifting SaaS",
    description:
      "A B2B corporate-gifting storefront on the Qykly platform. Businesses browse a curated catalog, build their own premium gift hampers and customize products, then check out with GST-ready billing and delivery or pickup. A Puck-driven homepage, PLP, PDP, hamper and product-customization flows and checkout, plus a React admin with pricing and customization modules. Next.js App Router with Redux Toolkit, a Puck page builder, Typesense instant search, i18next localization and a custom type-safe form system.",
    impact: [
      "Cut landing-page LCP from 5s to 1s by moving a Puck-built page to SSG and ISR.",
      "Built the build-your-own-hamper flow and product customization for corporate gifts.",
      "Delivered the Puck homepage, PLP, PDP and GST-ready checkout end-to-end.",
      "Added 3 self-serve admin modules so the business manages pricing without a developer.",
    ],
    tech: ["Next.js 14", "TypeScript", "Redux Toolkit", "Radix UI", "Framer Motion", "Zod", "i18next", "Puck", "Docker"],
    image: "/projects/qykly-home.webp",
    shots: [
      { label: "listing", src: "/projects/qykly-listing.webp" },
      { label: "product", src: "/projects/qykly-product.webp" },
      { label: "builder", src: "/projects/qykly-builder.webp" },
      { label: "checkout", src: "/projects/qykly-checkout.webp" },
    ],
    tint: "cyan",
    overview: {
      summary:
        "Qykly is a B2B corporate-gifting platform. Businesses browse a curated catalog, assemble their own premium hampers with a guided builder, customize products, and place orders with GST-ready billing and delivery or pickup. As part of a 3-person frontend team I worked end-to-end — the Puck-driven homepage, product listing and detail pages, the hamper and product-customization flows and checkout — and extended the React admin panel with modules for customization pricing, hamper customization and product customization. Built on Next.js with Redux Toolkit and a custom type-safe form system.",
      role: "Frontend Developer · 3-person frontend team",
      timeline: "2024–2025 · 3Embed (Qykly)",
      platform: "Qykly B2B SaaS",
      deepDive: {
        title: "How the landing page went from 5s to 1s",
        before: "5s",
        after: "1s",
        metric: "Largest Contentful Paint, measured in Lighthouse",
        steps: [
          { title: "Problem", body: "The landing page is built in Puck, so its layout is stored as data that the team edits, not as fixed code. In Lighthouse, the main content took 5 seconds to appear." },
          { title: "Change", body: "I moved the page to static generation with ISR. Next.js now prepares the page ahead of time and serves it from cache, instead of rendering it again for every visitor." },
          { title: "Trade-off", body: "A fully static page would need a new deploy for every edit, which defeats the point of a page builder. With ISR an edit can take a moment to appear, but the team still publishes without a release." },
        ],
      },
      highlights: [
        "Puck-driven homepage — reusable blocks the team edits visually, no code changes.",
        "Build-your-own-hamper flow — a step-by-step builder for custom corporate gifts.",
        "Product customization and GST-ready checkout with delivery or pickup.",
        "Extended the React admin with 3 self-serve modules — customization pricing, hamper and product customization — so the business manages options without a developer.",
      ],
      features: [
        { title: "Homepage (Puck)", body: "Visual page builder with reusable blocks — content and layout editable without code." },
        { title: "PLP & PDP", body: "Listings with Typesense search, filters, variants and add-to-cart." },
        { title: "Hamper & customization", body: "Guided flow to assemble custom hampers and personalize products at scale." },
        { title: "Checkout", body: "GST billing, delivery/pickup and an itemized order summary." },
        { title: "Admin — pricing", body: "New module to configure how customization options are priced." },
        { title: "Admin — customization", body: "Modules to manage hamper and product customization options end-to-end." },
      ],
      stack: ["Next.js 14", "TypeScript", "Redux Toolkit", "Radix UI", "Framer Motion", "Zod", "i18next", "Puck", "Docker"],
    },
  },
  {
    name: "Ideal",
    url: "https://idealonline.app/",
    category: "Social + live commerce",
    kind: "marketplace",
    description:
      "A social + live-selling marketplace — buy and sell from brands and users, sell live and sell via video. Built end-to-end by a 2-person frontend team; I owned the Social module (feed, stories, store profiles) and the LiveKit-powered Live-selling experience, and built its first Stripe checkout.",
    impact: [
      "Owned the Social module — feed, stories and store profiles.",
      "Built LiveKit-powered live selling where viewers shop in real time.",
      "Built the platform's first Stripe checkout.",
    ],
    live: true,
    tech: ["Next.js 12", "React", "JavaScript", "Redux-Saga", "Material-UI", "LiveKit", "Stripe", "Typesense", "MQTT"],
    image: "/projects/ideal-home.webp",
    shots: [
      { label: "social", src: "/projects/ideal-social.webp" },
      { label: "live", src: "/projects/ideal-live.webp" },
      { label: "product", src: "/projects/ideal-product.webp" },
    ],
    tint: "violet",
    overview: {
      summary:
        "Ideal is a marketplace where brands and users buy, sell live, and sell via video. As part of a 2-person frontend team building the storefront end-to-end, I owned the Social module — the feed, stories and store profiles — and the Live-selling module built on LiveKit, and earlier did the first Stripe checkout integration plus PDP and homepage-responsiveness work.",
      role: "Frontend Developer · 2-person frontend team (end-to-end)",
      timeline: "2023–2024 · 3Embed (Ideal)",
      platform: "Ideal marketplace",
      highlights: [
        "Social module — feed, stories and store profiles where users post and follow.",
        "Live-selling module on LiveKit — real-time video streams where viewers shop.",
        "First Stripe checkout integration, plus PDP and homepage-responsiveness work.",
      ],
      features: [
        { title: "Social feed & stories", body: "Feed, stories and posts on store profiles — the social side of the marketplace." },
        { title: "Live selling (LiveKit)", body: "Real-time live video streams where sellers showcase and viewers shop." },
        { title: "Shops, PLP & PDP", body: "Store listings and product pages across the marketplace." },
        { title: "Checkout (Stripe)", body: "Stripe-powered checkout — my first end-to-end payment integration." },
      ],
      stack: ["Next.js 12", "React", "JavaScript", "Redux-Saga", "Material-UI", "styled-components", "SCSS/Sass", "LiveKit", "Stripe", "Typesense", "MQTT", "Firebase"],
    },
  },
  {
    name: "TrulyFree",
    url: "https://www.trulyfree.com/",
    category: "E-commerce",
    kind: "marketplace + affiliate portal",
    description:
      "A live marketplace for non-toxic products, plus Sherpa — the partner portal where creators share links, join brand campaigns and earn commission on the orders they bring in.",
    impact: [
      "Owned the Social feed — shoppable video reels with HLS playback, comments, follows and post creation.",
      "Built reusable page-builder components so marketing launches live pages on its own, cutting page-launch time from days to hours, plus SEO-ready listing pages with ISR and Algolia search.",
      "Delivered partner-portal features — campaign marketplace, flat-fee deal negotiation, content upload and rewards.",
    ],
    live: true,
    tech: ["Next.js", "React", "Redux-Saga", "Puck", "Algolia", "HLS.js", "Spreedly", "Jest"],
    image: "/projects/truly-home.webp",
    shots: [
      { label: "plp", src: "/projects/truly-shop.webp" },
      { label: "pdp", src: "/projects/truly-product.webp" },
      { label: "cart", src: "/projects/truly-cart.webp" },
      { label: "checkout", src: "/projects/truly-checkout.webp" },
    ],
    tint: "cyan",
    overview: {
      summary:
        "TrulyFree is a large membership marketplace for non-toxic products that takes real customer orders, with a companion partner portal (Sherpa) where creators and affiliates earn commission. On the customer site I owned the Social feed, built page-builder home-page sections and SEO-ready listing pages, and contributed to cart, checkout and order pages. On the partner portal I built campaign discovery, deal negotiation and dashboard features. I also reviewed and merged team pull requests and worked AI-first with Claude Code and Cursor Agent.",
      role: "Frontend Developer · 5-person frontend team",
      timeline: "2023–2026 · 3Embed (TrulyFree)",
      platform: "Customer storefront + Sherpa partner portal",
      highlights: [
        "Social feed — vertical, shoppable video reels with HLS playback, comments, follows and post creation (in-browser video trim).",
        "Home page as reusable page-builder sections that marketing rearranges without a code release, with Jest + React Testing Library tests.",
        "SEO-ready category, brand and search pages with ISR, JSON-LD and Algolia; contributions to cart, checkout (Spreedly, Apple Pay, Google Pay) and orders.",
        "Partner portal — campaign marketplace with filters, flat-fee deal negotiation, content upload, sample requests and rewards.",
      ],
      features: [
        { title: "Social feed", body: "Trending and Following reels, scroll-snap autoplay, HLS video, comments, follows and shop-the-reel." },
        { title: "Cart & checkout", body: "Contributions to cart, checkout (Spreedly, Apple Pay, Google Pay) and order pages on a live checkout." },
        { title: "Home & listings", body: "Page-builder home sections, ISR listing pages, JSON-LD schema and Algolia search." },
        { title: "Partner portal", body: "Campaigns, deal negotiation and creator rewards that tie shared links to commissions." },
      ],
      stack: ["Next.js", "React 18", "Redux-Saga", "Puck", "Algolia", "HLS.js", "Spreedly", "Material-UI", "Ant Design", "Jest", "React Testing Library"],
    },
  },

];

// Display order for the Projects section — edit this list to reorder.
// Paris Panini is hidden for now — its entry is kept in projectList above; add "Paris Panini" here to show it again.
const projectOrder = ["TrulyFree", "Qykly", "Ideal"];
export const projects: Project[] = projectOrder
  .map((n) => projectList.find((p) => p.name === n))
  .filter((p): p is Project => Boolean(p));

export const stats = [
  { value: 4, suffix: "+", label: "Years experience" },
  { value: 6, suffix: "", label: "Production storefronts" },
  { value: 80, suffix: "%", label: "Faster landing page" },
  { value: 10, suffix: "+", label: "Integrations shipped" },
];

// No fabricated testimonials or articles — add real ones here when you have them,
// then re-enable <Testimonials /> / <Writing /> in src/app/page.tsx.
export const testimonials: { quote: string; name: string; title: string }[] = [];

export const articles: {
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  url: string;
}[] = [];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/* ---- Side builds: personal projects from github.com/Anu7891 (honest status on each) ---- */
export type SideBuild = {
  name: string;
  status: "Live" | "Coming soon";
  why: string;
  description: string;
  points: string[];
  stack: string[];
  repo: string;
  live?: string;
  preview: "image" | "kanban";
  image?: string;
};

const allSideBuilds: SideBuild[] = [
  {
    name: "Invoice App",
    status: "Live",
    why: "Built for a real transport business that was writing invoices by hand.",
    description: "Mobile-friendly invoicing for transport & logistics — trips, weights, rates and GST in, a clean printable A4 invoice out.",
    points: [
      "Live A4 preview that matches the printed page, with Print / Save as PDF",
      "Google sign-in with Firestore cloud sync that also works offline",
      "Auto numbering, GST, amount in words, and paid / unpaid tracking",
    ],
    stack: ["React 18", "Firebase", "Firestore", "Tesseract.js OCR", "Jest", "GitHub Actions"],
    repo: "https://github.com/Anu7891/My-Invoice-app",
    live: "https://invoice-react-app-three.vercel.app/?demo",
    preview: "image",
    image: "/projects/invoice-editor.webp",
  },
  {
    name: "snip — Link Shortener",
    status: "Live",
    why: "A small, fast link shortener with custom endings and QR codes.",
    description: "Shorten a link, pick your own ending, get a QR code and see how many times each link was opened.",
    points: [
      "Custom endings with validation and an atomic \"already taken\" check in Redis",
      "Click tracking, downloadable QR codes and a searchable list of your links",
      "Serverless API on Vercel, light / dark theme and keyboard shortcuts",
    ],
    stack: ["React 18", "TypeScript", "Vite", "Vercel Functions", "Upstash Redis", "Vitest"],
    repo: "https://github.com/Anu7891/link-shortener",
    live: "https://link-shortener-umber-phi.vercel.app",
    preview: "image",
    image: "/projects/snip-home.webp",
  },
  {
    name: "FlowPilot",
    status: "Coming soon",
    why: "Built to learn the full stack behind the frontends I ship every day.",
    description: "A full-stack project-management app — workspaces, a drag-and-drop task board, comments, invitations and notifications.",
    points: [
      "Kanban board with drag-and-drop ordering, list view, priority and due dates",
      "Owner / Admin / Member / Guest roles checked on the server",
      "JWT session cookies, Zod-validated API routes and an 8-step onboarding",
    ],
    stack: ["Next.js 14", "TypeScript", "TanStack Query", "Prisma", "PostgreSQL", "Zod"],
    repo: "https://github.com/Anu7891/flowpilot-app",
    preview: "kanban",
  },
];

// Only finished builds are shown. Set a build's status to "Live" and it appears on the site.
export const sideBuilds = allSideBuilds.filter((b) => b.status === "Live");
