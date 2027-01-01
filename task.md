# The Drift — Task Tracker

Legend: `[ ]` not started · `[/]` in progress · `[x]` done · `[-]` blocked / needs owner input

Plan: `implementationn.md` (v2). Order of work: D → A (A1–A5) → G → H → I → J → E → F. Items marked `[-]` and Segment C need the owner.

## Segment D — Verification
- [x] Preloader flow: sound on, mute button, scroll-to-enter, Esc
- [x] Parallax sections render on desktop (1440px) and mobile (375px), incl. new hero layers, stats, marquee, Arsenal tabs
- [x] Click & hold dossier: mouse, touch, keyboard
- [x] Comms form validation + mailto output
- [-] Type checking with `vue-tsc` (new dev dependency, needs owner approval)

## Segment A — Real content (copy is in plan section 10)
- [x] A1 Hero, Origin and Signal copy + real stats → `data/story.json`
- [x] A2 Four mission cards → `missions.cards`
- [x] A3 Service record + education → `archive.entries`; new Commendations block
- [x] A4 Arsenal: Intelligence / Interface / Systems
- [x] A5 LinkedIn URL; remove X unless there is an account
- [-] A6 Confirm contact email
- [-] A7 CV without phone number in `public/` + `footer.columns[2].ctaHref`
- [-] A8 Project screenshots / clips; confirm role on CreditSight AI
- [-] A9 Clean up project READMEs and résumé mismatches (list in section 10)

## Segment B — Hacknovate structure gaps
- [x] B1 Hero headline layer + extra parallax depth layers (far ridge, headline, near ridge, scroll cue)
- [x] B2 Stat blocks with count-up in Signal (real values added in A1)
- [x] B3 Marquee band in Matrix Wipe (two crossing bands, `story.json` → `bridge.marquee`)
- [x] B4 Tabbed Arsenal (skills per discipline, ARIA tabs + arrow keys)
- [x] B5 Dossier status states (Completed / Active)

## Segment C — Contact form delivery
- [-] Decide: mailto (current) vs. direct send (form service / server route)

## Segment G — Opening sequence (plan phases 1–2)
- [/] G1 `overflow-x: clip` on page wrappers (done); `usePinnedScene.ts` moves to H1, its first real use
- [x] G2 M2 docking hero card, Genesis → Origin (`useCardDock.ts`)
- [x] G3 First screen: name, plain role, "VIEW MISSIONS" button
- [x] G4 Preloader once per session
- [x] G5 M7 progress block behind the nav

## Segment H — Signal and wipe (plan phase 3)
- [ ] H1 M3 pinned sky with two statements
- [ ] H2 Point-cloud terrain from `ParticleField.ts`, lazy-loaded (`HeroScene.vue` is currently unused)
- [ ] H3 M6 pinned capsule wipe; move the marquee
- [-] H4 Sunset sky + foreground mountain art

## Segment I — Missions (plan phase 4)
- [ ] I1 M4 fan-out deck with drag, arrows and buttons
- [ ] I2 `/missions/[slug]` case-study pages + `data/missions/*.json`
- [ ] I3 Card-to-page transition, Back restores position
- [ ] I4 Case-study copy for the four missions (visuals: A8)

## Segment J — Archive to footer (plan phase 5)
- [ ] J1 M1 `FolderPortal.vue` for Vault and Dossier
- [x] J2 "SHOW RECORD" button beside click & hold
- [ ] J3 M5 Arsenal wordmark reveal
- [ ] J4 M8 full-width footer wordmark
- [ ] J5 `ScrambleText.vue` + hover sounds
- [-] J6 Vault and dusk balcony art

## Segment E — Polish & docs
- [ ] Update README.md + .agents/AGENTS.md to the new chapter map
- [ ] Refresh asset-manifest.json descriptions
- [x] Remove dead HUD tweens in SectionHero
- [x] SEO/OG copy + noscript fallback for preloader (share image still needed)
- [ ] Lighthouse pass

## Segment F — Ship
- [ ] Commit on `feat/the-drift`
- [-] Hosting choice (Vercel / Netlify)
