<div align="center">

<a href="https://devpilotx.me/"><img src="public/mascot.svg" width="110" height="110" alt="DevPilotX mascot"></a>

# Dipanshu Kumar · @Dipanshu03J

**I take a problem and build the software that solves it.**

<a href="https://devpilotx.me/"><img src="https://img.shields.io/badge/Portfolio-devpilotx.me-171717?style=for-the-badge" alt="Portfolio: devpilotx.me"></a>
<a href="mailto:connect.dipanshukumar@gmail.com"><img src="https://img.shields.io/badge/Email-connect.dipanshukumar%40gmail.com-2563EB?style=for-the-badge" alt="Email: connect.dipanshukumar@gmail.com"></a>
<a href="https://buymeacoffee.com/devpilotx"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-devpilotx-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

[LinkedIn](https://www.linkedin.com/in/dipanshu03j) &nbsp;·&nbsp; [X](https://x.com/dipanshu03j) &nbsp;·&nbsp; [Instagram](https://www.instagram.com/dipanshu03j/) &nbsp;·&nbsp; [YouTube](https://www.youtube.com/@Dipanshu03J)

</div>

<br>

<h2 align="center">About me</h2>

I work under the name DevPilotX. My hands-on tools are Python, shell scripts, Linux, Docker and the servers I run on AWS and Oracle Cloud. The rest is making the calls and getting things shipped, whether I build it myself, lead a small team, or use AI to move fast.

<h2 align="center">What I'm building</h2>

<div align="center">

| Project | What it is | Status |
| :-- | :-- | :-- |
| [**Techcyme**](https://devpilotx.me/projects/techcyme/) | Website and CRM for a digital marketing studio | ![Live](https://img.shields.io/badge/Live-16A34A?style=flat-square) |
| [**PaisaReality**](https://devpilotx.me/projects/paisareality/) | Free money tools and daily prices for India | ![Live](https://img.shields.io/badge/Live-16A34A?style=flat-square) |
| [**Maanak**](https://devpilotx.me/projects/maanak/) | Checking package labels, with the evidence kept | ![Prototype](https://img.shields.io/badge/Prototype-D97706?style=flat-square) |
| [**quantsys**](https://devpilotx.me/projects/quantsys/) | A rules-based trading system for Indian stocks | ![Paper trading](https://img.shields.io/badge/Paper%20trading-2563EB?style=flat-square) |

</div>

The full project directory is on [devpilotx.me/projects](https://devpilotx.me/projects/).

<h2 align="center">Tools I use</h2>

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,bash,linux,git,github,docker,postgres,aws" alt="Python, Bash, Linux, Git, GitHub, Docker, PostgreSQL and AWS">
</p>

<h2 align="center">About this repo</h2>

This is the code behind [devpilotx.me](https://devpilotx.me/). It's a Next.js site exported as plain files and hosted on Cloudflare Pages, and a push to `main` goes live in about a minute.

<a href="https://github.com/devpilotX/devpilotX/actions/workflows/ci.yml"><img src="https://github.com/devpilotX/devpilotX/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
<img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" alt="Next.js 16">
<img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5">
<img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
<img src="https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflarepages&logoColor=white" alt="Cloudflare Pages">

<details>
<summary><b>Run it, write a post, publish</b></summary>
<br>

You need Node.js 20.9 or newer and pnpm 10.

```bash
pnpm install
pnpm dev      # opens at http://localhost:3000
pnpm check    # lint, build, type check, links and SEO: run it before you push
```

**New post:** add a file such as `content/my-post.mdx`. The file name becomes the address. Start it with:

```md
---
title: "Your post title"
publishedAt: "2026-11-02"
summary: "One or two sentences, 70 to 165 characters."
---
```

Write the post below that, then commit the file and push to `main`.

**Newsletter.** Add `newsletter: true` to an MDX post to include it on `/newsletter/` and in `/newsletter/feed.xml`. The original `/blog/<slug>/` URL is the issue permalink. Set `NEWSLETTER_SIGNUP_URL` to the provider’s public HTTPS signup page at build time to enable email signup links on the homepage and archive. Without it, readers can subscribe by RSS.

**Portfolio content.** Edit `src/data/projects.ts` for project marks, results, release status and case studies. The dated revenue snapshot is in `src/data/build-log.ts`. Social profiles and contact details are in `src/data/resume.tsx`. The homepage profile uses `src/assets/portrait-256.webp` in `src/components/profile.tsx`, with a public copy for identity metadata at `public/portrait.png`.

Keep `public/google3419091e9a1248e3.html` and `public/_redirects`: they keep Google Search Console verified.

</details>

<br>

<div align="center">
<sub>MIT license &nbsp;·&nbsp; Based on the <a href="https://github.com/magicuidesign/portfolio">portfolio template by Dillion Verma</a></sub>
</div>
