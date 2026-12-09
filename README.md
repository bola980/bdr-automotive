# BDR Automotive — scroll-driven demo site

A demo website for **BDR Automotive**, an independent auto repair shop in
Holliston, MA (4.9 stars, 395 Google reviews). Built as a scroll-driven
site in the style of the CAR VAULT reel: one pinned 100svh stage where the
shop's story unfolds as you scroll — bring it in, we look and photograph,
plain English, you say go, fixed properly, back on the road.

**This is a demo only.** It was built as a custom preview for BDR
Automotive. No contact has been made with the shop, and the estimate form
sends nothing anywhere.

## Stack

Next.js App Router (static export) + Lenis + GSAP ScrollTrigger, same
pattern as the CRUMB & MELT build: one pinned stage, photos + headlines
sharing the frame, one timeline, scrub 0.5, sequential headline swaps
(fade + slide, never two at once), step indicator driven by the playhead.
Mobile 390px keeps the one-frame layout — the photo fills the stage and
the headline overlays its lower area.

## Deploy

GitHub Pages (permanent): https://bola980.github.io/bdr-automotive/
The live site is served from the `gh-pages` branch (the static export in
`out/`). It does **not** auto-deploy on push to `main` yet — the deploy
workflow (`.github/workflows/deploy.yml`) could not be pushed because the
GitHub token here lacks the `workflow` scope. To redeploy after a change:

```bash
npm run build
git worktree add /tmp/bdr-gh-pages gh-pages   # first time only
cd /tmp/bdr-gh-pages && git pull
rm -rf ./* && cp -r ~/workspace/your_files/bdr-automotive/out/* .
git add -A && git commit -m "Deploy" && git push origin gh-pages
```

(Keep the `.nojekyll` file in the branch root — without it, GitHub Pages
ignores the `_next/` assets.) To get auto-deploy, add
`.github/workflows/deploy.yml` via the GitHub web UI (or a token with the
`workflow` scope) and set Pages source to GitHub Actions.

## Develop

```bash
npm install
npm run build   # static export to out/
npm run dev
```

## Facts used (verbatim, from the BDR listing)

- BDR Automotive, Independent Auto Repair, Holliston, MA
- 4.9 stars, 395 Google reviews
- (508) 429-4720 · 1605 Washington St, Holliston, MA 01746
- Mon–Thu 7:00 AM–6:00 PM (Fri–Sun: call the shop)
- ASE-certified; Toyota T-TEN graduate; loaner cars; Jeep frame repairs
