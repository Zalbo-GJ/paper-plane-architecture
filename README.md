<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/hero-dark.svg">
  <img src="docs/hero-light.svg" alt="Paper Plane Architecture: Marketing and case-study site for an architecture firm: sector filters, photo-led project pages and fast loads." width="100%">
</picture>

<p align="center">
  <a href="https://paperplanearch.com"><img src="https://img.shields.io/badge/▶_Open_live_demo-d62828?style=for-the-badge" alt="Open live demo"></a>
  <a href="#-quick-start"><img src="https://img.shields.io/badge/Quick_start-30363d?style=for-the-badge" alt="Quick start"></a>
  <br>
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js"> <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React"> <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"> <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>

<table>
  <tr>
    <td width="50%" valign="top">🗂️&nbsp; <b>Work index:</b> featured projects plus filters for K-12, higher education, healthcare, commercial, religious and public sector</td>
    <td width="50%" valign="top">🏛️&nbsp; <b>60+ case studies:</b> each project gets its own page and route, from schools and churches to clinics and city halls</td>
  </tr>
  <tr>
    <td width="50%" valign="top">🧭&nbsp; <b>Who we serve and how we help:</b> sector pages and a step-by-step process section that explain the practice</td>
    <td width="50%" valign="top">⚡&nbsp; <b>Fast pages:</b> LCP went from 6.67s to 1.38s and layout shift to 0, using <code>next/image</code> and static case-study pages</td>
  </tr>
  <tr>
    <td width="50%" valign="top">✉️&nbsp; <b>Contact flow:</b> every page ends in a contact call-to-action that routes to the contact page</td>
    <td width="50%" valign="top">🧱&nbsp; <b>Built to hand over:</b> components for hero, stats, quotes and project grids so new pages reuse the same blocks</td>
  </tr>
</table>

<h3 align="center">📸 Screens</h3>

<table>
  <tr>
    <td width="50%" align="center" valign="top"><a href="docs/screens/01-home.jpg"><img src="docs/screens/01-home.jpg" alt="Home: Full-bleed hero with the firm's positioning"></a><br><b>Home</b><br><sub>Full-bleed hero with the firm's positioning</sub></td>
    <td width="50%" align="center" valign="top"><a href="docs/screens/02-work.jpg"><img src="docs/screens/02-work.jpg" alt="Work: Project index filtered by sector"></a><br><b>Work</b><br><sub>Project index filtered by sector</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="docs/screens/03-case-study.jpg"><img src="docs/screens/03-case-study.jpg" alt="Case study: Project pages with a photo-led hero"></a><br><b>Case study</b><br><sub>Project pages with a photo-led hero</sub></td>
    <td width="50%" align="center" valign="top"><a href="docs/screens/04-about.jpg"><img src="docs/screens/04-about.jpg" alt="About: Principal-led practice and process"></a><br><b>About</b><br><sub>Principal-led practice and process</sub></td>
  </tr>
</table>

<a id="-quick-start"></a>

<details>
<summary><b>🚀 Quick start</b></summary>

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build && npm start` serves the production build.

</details>

<details>
<summary><b>🧰 Tech stack</b></summary>

| Layer | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS |
| Images | next/image with remote Unsplash patterns and local photography |
| Case studies | Static HTML pages under public/work/, one per project |
| Hosting | Vercel, on paperplanearch.com |

</details>

<details>
<summary><b>📁 Project structure</b></summary>

```text
src/
  app/              routes: home, work, who-we-serve, how-we-help, about, contact
    work/<project>/ featured case-study pages
  components/       Hero, Stats, Process, WorkGrid, SectorNav, FeaturedProject, Quote...
  lib/projects.ts   project data and sectors
public/work/        static case-study pages
```

</details>

<p align="right"><sub>Made by <a href="https://github.com/Zalbo-GJ">Zalbo</a> · more projects on my profile</sub></p>
