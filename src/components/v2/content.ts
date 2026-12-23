// Copy for the v2 homepage. Contact details come from @/lib/data so they stay in one place.
export const rotatingWords = ["fast storefronts", "design systems", "live commerce", "page builders", "checkout flows"];

export const marqueeTop = ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind", "Core Web Vitals"];
export const marqueeBottom = ["Stripe", "Typesense", "Algolia", "LiveKit", "Jest", "GraphQL", "Puck"];

export const coreStack = ["React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "SSR / SSG / ISR", "GraphQL", "Jest + RTL", "Node.js"];

export const v2Projects = [
  {
    name: "TrulyFree",
    image: "/projects/truly-home.webp",
    color: "#cfe3ff",
    ink: "#0b1a33",
    category: "E-commerce marketplace",
    win: "Owned the shoppable video social feed",
    description: "A live US marketplace for non-toxic products, plus Sherpa, the partner portal where creators earn commission.",
    tags: ["Next.js", "HLS video", "Algolia", "Affiliate portal"],
    url: "https://www.trulyfree.com/",
  },
  {
    name: "Qykly",
    image: "/projects/qykly-home.webp",
    color: "#d4ff3f",
    ink: "#0b0b0d",
    category: "B2B corporate gifting",
    win: "LCP 5s → 1s with SSG + ISR",
    description: "Businesses build premium gift hampers and customize products, then check out with GST-ready billing.",
    tags: ["App Router", "Puck", "Typesense", "i18next"],
    url: "https://qykly.com/en/hamper",
  },
  {
    name: "Ideal",
    image: "/projects/ideal-home.webp",
    color: "#ff8fc4",
    ink: "#2a0518",
    category: "Social + live commerce",
    win: "Built LiveKit live selling",
    description: "Buy and sell from brands and users, live and via video. Owned the social module and built its first Stripe checkout.",
    tags: ["Next.js", "LiveKit", "Stripe", "MQTT"],
    url: "https://idealonline.app/",
  },
  {
    name: "Paris Panini",
    image: "/projects/paris-home.webp",
    color: "#ffb36b",
    ink: "#2a1200",
    category: "Food commerce",
    win: "Real-time order updates over MQTT",
    description: "A London food-ordering storefront with fast menu filtering and Stripe plus Razorpay checkout.",
    tags: ["Next.js", "Typesense", "Razorpay", "MQTT"],
    url: "https://parispanniblr.newkommerce.com/",
  },
];

// **text** renders bold.
export const journey = [
  {
    when: "Oct 2022 – Dec 2026",
    title: "Frontend Web Developer · 3Embed Software Technologies",
    points: [
      "Cut Qykly's landing page LCP by **~80% (5s → 1s)** with Next.js SSG and ISR.",
      "Delivered **6 production storefronts**: PLP, PDP, cart and checkout, mobile-first.",
      "Built a **reusable component library and page builder**: launches in hours, not days.",
      "Tested with **Jest + RTL**, monitored with Sentry, and **mentored a junior developer**.",
    ],
  },
  {
    when: "Sep 2020 – Sep 2022",
    title: "Career switch to web development",
    points: ["Taught myself **JavaScript and React** while working in the family business.", "Joined **3Embed** in Oct 2022 and completed the **upGrad Full Stack Web Development** certification (Nov 2022)."],
  },
  { when: "2016 – 2020", title: "B.E. Mechanical Engineering · MGITER Navsari", points: ["CGPA **8.69 / 10**."] },
];

export const terminalLines: [string, string][] = [
  ["$ ", "g"], ["npx whoami\n", ""],
  ["anubhav singh", "p"], [" · frontend developer\n", ""],
  ["$ ", "g"], ["cat stack.json\n", ""],
  ['{ "core": ["React", "Next.js", "TypeScript"],\n  "state": "Redux Toolkit",\n  "perf": "SSR / SSG / ISR",\n  "years": 4 }\n', ""],
  ["$ ", "g"], ["npm run hire-me\n", ""],
  ["✓ ready in 1.0s", "g"],
];
