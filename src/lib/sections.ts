import { site, sideBuilds, testimonials } from "./data";

/** Section ids in page order (see app/page.tsx), without the ones that are switched off or empty. */
const order = [
  "about",
  "experience",
  "projects",
  site.showSideBuilds && sideBuilds.length > 0 && "builds",
  "skills",
  "achievements",
  testimonials.length > 0 && "testimonials",
  "contact",
];
const shown = order.filter(Boolean);

/** The number shown above a section's title, e.g. "03". */
export const sectionNumber = (id: string) => String(shown.indexOf(id) + 1).padStart(2, "0");
