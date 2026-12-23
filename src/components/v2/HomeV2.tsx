import { Fragment } from "react";
import { site } from "@/lib/data";
import { V2Effects } from "./V2Effects";
import { coreStack, journey, marqueeBottom, marqueeTop, rotatingWords, terminalLines, v2Projects } from "./content";
import "./v2.css";

// Runs before first paint: turns on the animated states, and skips the loader
// after the first visit in this browser session.
const bootScript =
  "(function(){var d=document.documentElement;d.classList.add('v2-js');try{if(sessionStorage.getItem('v2-seen'))d.classList.add('v2-noload');sessionStorage.setItem('v2-seen','1')}catch(e){d.classList.add('v2-noload')}})();";

/** Renders **bold** segments. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

function Letters({ word, offset = 0, outline = false }: { word: string; offset?: number; outline?: boolean }) {
  return (
    <>
      {[...word].map((c, i) => (
        <span key={i} className={`ch${outline ? " outline" : ""}`} style={{ "--i": i + offset } as React.CSSProperties}>
          {c}
        </span>
      ))}
    </>
  );
}

export function HomeV2({ fontClass }: { fontClass: string }) {
  return (
    <div className={`v2 ${fontClass}`} id="v2">
      <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      <div className="loader" id="v2-loader" aria-hidden="true">
        <span>
          {site.name}
          <br />
          {site.role}
        </span>
        <b id="v2-lc">0</b>
      </div>
      <div className="spot" id="v2-spot" aria-hidden="true" />
      <div className="cur" id="v2-cur" aria-hidden="true">
        <span>View</span>
      </div>

      <nav className="nav" aria-label="Main">
        <a href="#top" className="hide">Home</a>
        <a href="#proof">Proof</a>
        <a href="#work">Work</a>
        <a href="#journey" className="hide">Journey</a>
        <a href="#contact" className="hire">Hire me</a>
      </nav>

      <main id="main">
        <header className="hero wrap" id="top">
          <div className="topline">
            <span className="live">
              <i className="pulse" />
              Available for work: on-site, hybrid, remote
            </span>
            <span className="mono">
              {site.shortLocation} · <span data-clock>--:--</span> IST
            </span>
          </div>
          <h1 className="name" aria-label={site.name}>
            <span className="ln" aria-hidden="true">
              <Letters word={site.firstName} />
            </span>
            <span className="ln" aria-hidden="true">
              <span className="pill">
                <img src="/profile-v2.webp" alt="" width={424} height={424} />
              </span>
              <Letters word={site.lastName} offset={7} outline />
            </span>
          </h1>
          <div className="sub">
            <p>
              Frontend developer who builds{" "}
              <span className="rot" id="v2-rot" data-words={JSON.stringify(rotatingWords)}>
                {rotatingWords[0]}
              </span>
              <br />
              with React, Next.js and TypeScript.
            </p>
            <div className="ctas">
              <a className="btn main" href="#work">See my work ↓</a>
              <a className="btn" href={site.resumeUrl} target="_blank" rel="noreferrer">Resume ↗</a>
            </div>
          </div>
        </header>

        <div className="mq" aria-hidden="true">
          <div className="t">
            {[...marqueeTop, ...marqueeTop].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>
        <div className="mq rev" aria-hidden="true">
          <div className="t">
            {[...marqueeBottom, ...marqueeBottom].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>

        <section id="proof">
          <div className="wrap">
            <div className="label mono">Proof, not promises</div>
            <h2 className="rv">I made a real landing page <em>5× faster.</em></h2>
            <div className="speed">
              <div className="card rv" data-speed>
                <div className="gauge">
                  <div className="ring" id="v2-ring">
                    <div>
                      <span>
                        <b id="v2-lcp">1.0s</b>
                        <small>Largest paint</small>
                      </span>
                    </div>
                  </div>
                  <div className="bars">
                    <div className="bar">
                      <div className="row"><span>Before: client-rendered</span><b>5.0s</b></div>
                      <div className="tr"><div className="fl" id="v2-b1" style={{ background: "#ff4d4d", width: "100%" }} /></div>
                    </div>
                    <div className="bar">
                      <div className="row"><span>After: Next.js SSG + ISR</span><b>1.0s</b></div>
                      <div className="tr"><div className="fl" id="v2-b2" style={{ background: "var(--acc)", width: "20%" }} /></div>
                    </div>
                    <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>
                      Qykly landing page, measured in Lighthouse. Still editable by marketing, no release needed.
                    </p>
                  </div>
                </div>
                <button type="button" className="replay" id="v2-replay">↻ Replay</button>
              </div>
              <div className="stats">
                <div className="card a rv"><div className="big-num" data-n="6">6</div><p>Production storefronts shipped</p></div>
                <div className="card rv" style={{ "--d": "80ms" } as React.CSSProperties}><div className="big-num"><span data-n="4">4</span>+</div><p>Years with React &amp; Next.js</p></div>
                <div className="card rv" style={{ "--d": "160ms" } as React.CSSProperties}><div className="big-num" style={{ fontSize: "clamp(44px,5vw,72px)" }}>Days<span className="acc">→</span>hrs</div><p>Page launches with my page builder</p></div>
                <div className="card rv" style={{ "--d": "240ms" } as React.CSSProperties}><div className="big-num"><span data-n="80">80</span>%</div><p>Faster landing page load</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="label mono">What I do</div>
            <h2 className="rv">Fast, reusable frontends for <em>commerce</em> teams.</h2>
            <div className="bento">
              <div className="card term w4 mono rv" data-term>
                <div className="dots"><i /><i /><i /></div>
                <pre id="v2-term" data-lines={JSON.stringify(terminalLines)}>
                  {terminalLines.map(([txt, cls], i) => <span key={i} className={cls || undefined}>{txt}</span>)}
                </pre>
              </div>
              <div className="card rv" style={{ "--d": "80ms" } as React.CSSProperties}>
                <h3>Based in Surat</h3>
                <p>Working with teams across time zones.</p>
                <div className="clock mono" data-clock>--:--</div>
                <div className="globe" aria-hidden="true" />
              </div>
              <div className="card w3 rv">
                <h3>Core stack</h3>
                <p>What I use every day to ship.</p>
                <div className="chips">{coreStack.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
              <div className="card w3 ai rv" style={{ "--d": "80ms" } as React.CSSProperties}>
                <h3>AI-first workflow</h3>
                <p>I ship features faster with AI tools, and review every AI change before it merges.</p>
                <div className="tools"><span>Claude Code</span><span>Cursor Agent</span><span>Grok</span></div>
              </div>
              <div className="card rv"><h3>Performance</h3><p>Core Web Vitals, lazy loading, ISR and caching.</p></div>
              <div className="card rv" style={{ "--d": "80ms" } as React.CSSProperties}><h3>SEO</h3><p>SSR/SSG, structured data and sitemaps so product pages rank.</p></div>
              <div className="card rv" style={{ "--d": "160ms" } as React.CSSProperties}><h3>Real-time commerce</h3><p>Stripe, Razorpay, Typesense, LiveKit, MQTT and WebSockets.</p></div>
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="label mono">Selected work</div>
            <h2 className="rv">Storefronts with <em>real customers</em> on them.</h2>
            <div>
              {v2Projects.map((p, i) => (
                <a
                  key={p.name}
                  className="proj"
                  data-view
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ "--c": p.color, "--k": p.ink, top: 90 + i * 18 } as React.CSSProperties}
                >
                  <div className="info">
                    <div>
                      <div className="num mono">0{i + 1} / {p.category}</div>
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      <span className="win">★ {p.win}</span>
                    </div>
                    <div className="tg">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                  <div className="vis">
                    <img src={p.image} alt={`${p.name} homepage`} loading="lazy" decoding="async" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="label mono">Journey</div>
            <h2 className="rv">From mechanical engineer to <em>frontend developer.</em></h2>
            <div className="tl" id="v2-tl">
              <div className="fill" id="v2-fill" />
              {journey.map((j) => (
                <div className="job rv" key={j.when}>
                  <div className="when mono">{j.when}</div>
                  <h3>{j.title}</h3>
                  <ul>{j.points.map((pt) => <li key={pt}><Rich text={pt} /></li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="end" id="contact">
        <div className="wrap">
          <div className="label mono">Got a role or a project?</div>
          <h2 className="rv">Let&apos;s <em>talk.</em></h2>
          <a className="mag" id="v2-mag" href={`mailto:${site.email}`}>Say hello ↗</a>
          <div className="mail"><a href={`mailto:${site.email}`}>{site.email}</a></div>
          <div className="more">
            <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn" href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="btn" href={site.resumeUrl} target="_blank" rel="noreferrer">Resume ↗</a>
          </div>
          <div className="ghost" aria-hidden="true">{site.firstName.toUpperCase()}</div>
          <div className="foot">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <a href="/classic">View the classic design →</a>
            <span>Built with Next.js</span>
          </div>
        </div>
      </footer>
      <V2Effects />
    </div>
  );
}
