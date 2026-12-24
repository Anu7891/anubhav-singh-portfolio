import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import { Img } from "./ui/Img";
import { techs } from "./ui/techIcons";

const ORBIT = ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "Node.js", "Git"];
const icons = ORBIT.flatMap((name) => techs.filter((t) => t.name === name));

/** My photo with the main tools circling it on a tilted 3D ring, behind and in front. CSS only; pauses on hover, flat and still under reduced motion. */
export function HeroPhoto() {
  return (
    <div data-source="src/components/HeroPhoto.tsx" className="hero-photo">
      <div className="hero-scene" data-tilt="10">
        <Img
          src="/profile-hero.webp"
          alt={`Portrait of ${site.name}`}
          width={414}
          height={414}
          widths={[256, 384, 640]}
          sizes="(max-width: 1023px) 136px, 208px"
          loading="eager"
          className="hero-photo-img"
        />
        <ul className="hero-orbit" aria-label="Main tools">
          {icons.map((t, i) => (
            <li key={t.name} style={{ "--a": `${(360 / icons.length) * i}deg`, "--turn": i / icons.length } as CSSProperties}>
              <span title={t.name}>
                {t.svg}
                <span className="sr-only">{t.name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
