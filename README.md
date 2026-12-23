# Anubhav Singh — Frontend Developer Portfolio

**Live site:** [anubhavsingh-portfolio.vercel.app](https://anubhavsingh-portfolio.vercel.app/)

A fast, accessible portfolio for a Frontend Developer with 4+ years of experience building production
commerce platforms in React and Next.js. It includes case studies of live projects, a résumé preview, a
⌘K command palette and an AI assistant that answers questions about my work.

![Portfolio preview](src/app/opengraph-image.png)

## Featured work

| Project | What it is | What I built |
| --- | --- | --- |
| [TrulyFree](https://www.trulyfree.com/) | Live US marketplace + Sherpa affiliate portal | Social feed (shoppable video reels), page-builder home sections, SEO listing pages with Algolia, partner-portal campaigns and deals |
| [Qykly](https://qykly.com/en/hamper) | B2B corporate-gifting SaaS | Hamper builder, product customization, GST-ready checkout, 3 self-serve admin modules |
| [Ideal](https://idealonline.app/) | US social + live-commerce marketplace | Social module (feed, stories, profiles), LiveKit live selling, first Stripe checkout |

Open any project on the site for the full case study: role, timeline, highlights, features, stack and screenshots.

## Features

- **Project case studies:** each card shows what I built at a glance, plus a "Live in production" badge for live sites. A macOS-style window holds the full overview and a screenshot gallery.
- **AI assistant:** a Groq-powered chatbot that answers questions about my experience. It falls back to rule-based answers when no API key is set.
- **Résumé modal:** the Hero *Resume* button opens an in-page PDF preview with download and open-in-new-tab.
- **Inspect mode:** hover any part of the page to see the React component that drew it, and click to open its source on GitHub.
- **Live page speed:** the Hero shows this page's own LCP, measured in the visitor's browser.
- **⌘K / Ctrl+K command palette:** jump to sections, copy my email, open links.
- **Theme:** dark/light toggle and an accent-colour customizer, both saved in the browser.
- **Polish:** experience timeline, count-up stats, animated skill groups, scroll progress and back-to-top.
- **Contact form:** opens a pre-filled email, so it needs no backend.
- **SEO:** metadata, sitemap, robots and an OpenGraph image.
- **Accessibility:** skip link, visible focus rings, focus-trapped modals, keyboard navigation, `prefers-reduced-motion`.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript 5 |
| UI | React 19 |
| Styling | Tailwind CSS v4 |
| State | Zustand |
| AI backend | [Groq](https://console.groq.com) (OpenAI-compatible) |
| Hosting | Vercel |

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Environment variables (optional)

The site works without any keys. Add these to a `.env.local` file to turn on live AI answers:

| Variable | Required | Description |
| --- | --- | --- |
| `GROQ_API_KEY` | No | Enables live AI answers ([get a free key](https://console.groq.com)) |
| `GROQ_MODEL` | No | Overrides the model (default: `openai/gpt-oss-20b`) |

```bash
GROQ_API_KEY=your_key_here
```

## Editing content

All site content lives in [`src/lib/data.ts`](src/lib/data.ts). Edit it once and it updates everywhere,
including the AI assistant's context.

| To change | Edit in `data.ts` |
| --- | --- |
| Name, tagline, links, location | `site` |
| About text and cards | `about` |
| Work history | `experience` |
| Projects and case studies | `projectList` |
| Which projects show, and in what order | `projectOrder` (a project left out of this list is hidden but kept) |
| Stats and achievements | `stats`, `achievements` |
| Skills | `skillCategories` |

To update the résumé, replace `public/resume.pdf` and keep the same file name.

## Project structure

```
src/
  app/            App Router pages, layout, metadata, sitemap, robots
    api/chat/     Groq-backed assistant endpoint
  components/     Page sections (Hero, Projects, …) and UI primitives
  lib/data.ts     Single source of truth for all site content
public/           Profile photo, project screenshots and resume.pdf
```

## Deploy

Import the repo into [Vercel](https://vercel.com). If you want live AI answers, add `GROQ_API_KEY` under
**Settings → Environment Variables**, then deploy. Every push to `main` deploys automatically.

## Contact

- Email: [singhanubhav1958@gmail.com](mailto:singhanubhav1958@gmail.com)
- LinkedIn: [anubhav-singh-50a197191](https://www.linkedin.com/in/anubhav-singh-50a197191)
- GitHub: [@Anu7891](https://github.com/Anu7891)
