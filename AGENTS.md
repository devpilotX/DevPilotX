# DevPilotX portfolio handoff

- This repo is `devpilotX/devpilotX`. Next.js exports the site to `out/`, and Cloudflare Pages publishes `main` to `https://devpilotx.me/`.
- Start with `git status --short --branch` and `git log -5 --oneline`. Preserve local files and user edits. Use Git history and open pull requests to recover the latest work after a session changes.
- For a requested release, branch from current `origin/main`, run `pnpm check`, and open a pull request. Wait for GitHub Actions and the Cloudflare preview before merging. Confirm the production Actions run and its live smoke test after merging.
- The homepage has a compact live-clock preview. The standalone Meeting Window planner is at `/tools/meeting-window/`. Its clock and scheduling logic lives in `src/lib/meeting-window.ts`. Run its tests with `node --experimental-strip-types --test scripts/meeting-window.test.mjs`.
- Publish a newsletter issue as `content/<slug>.mdx` with `title`, `publishedAt`, `summary`, and `newsletter: true`. The issue is published at `/blog/<slug>/` and appears in the web archive and newsletter RSS feed. The optional Cloudflare build variable `NEWSLETTER_SIGNUP_URL` enables email signup through a provider. Email sending happens through that provider.
- The public contact address is defined in `src/data/resume.tsx`. Keep the README badge, `package.json`, and `public/.well-known/security.txt` in sync when it changes.
- The profile photo source is `src/assets/portrait-256.webp`, with `public/portrait.png` used for metadata. Preserve Google site verification and Cloudflare redirect files.
