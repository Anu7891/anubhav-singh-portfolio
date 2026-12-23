import { site } from "./data";

/** GitHub page for a file in this repo, e.g. sourceUrl("src/app/page.tsx"). */
export const sourceUrl = (path: string) => `${site.repo}/blob/main/${path}`;
