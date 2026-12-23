import { Space_Grotesk } from "next/font/google";
import { HomeV2 } from "@/components/v2/HomeV2";

// New v2 design. The previous homepage is kept at /classic (src/app/classic/page.tsx).
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-v2",
  display: "swap",
});

export default function Home() {
  return <HomeV2 fontClass={grotesk.variable} />;
}
