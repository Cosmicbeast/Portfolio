# The Drift — Task Tracker

Legend: `[ ]` not started · `[/]` in progress · `[x]` done · `[-]` blocked / needs owner input

Plan: `implementationn.md` (v2). Order of work: D → G → H → I → J → E → F. Segments A and C are owner input; A's project content is needed before I.

## Segment D — Verification
- [/] Preloader flow: sound on, mute button, scroll-to-enter, Esc
- [ ] Parallax sections render on desktop (1440px) and mobile (375px), incl. new hero layers, stats, marquee, Arsenal tabs
- [ ] Click & hold dossier: mouse, touch, keyboard
- [ ] Comms form validation + mailto output
- [-] Type checking with `vue-tsc` (new dev dependency, needs owner approval)

## Segment A — Real content (owner supplies)
- [-] Mission cards 02–04 (`data/story.json` → `missions.cards`)
- [-] Dossier entries (`archive.entries`)
- [-] LinkedIn / X URLs, confirm contact email
- [-] CV PDF in `public/` + `footer.columns[2].ctaHref`
- [-] Origin bio + Signal headline in owner's voice
- [-] Signal stat values (`signal.stats`), Systems skills list (`arsenal.cards[2].skills`)

## Segment B — Hacknovate structure gaps
- [x] B1 Hero headline layer + extra parallax depth layers (far ridge, headline, near ridge, scroll cue)
- [x] B2 Stat blocks with count-up in Signal (values are placeholders, see A)
- [x] B3 Marquee band in Matrix Wipe (two crossing bands, `story.json` → `bridge.marquee`)
- [x] B4 Tabbed Arsenal (skills per discipline, ARIA tabs + arrow keys)
- [x] B5 Dossier status states (Completed / Active / Upcoming)

## Segment C — Contact form delivery
- [-] Decide: mailto (current) vs. direct send (form service / server route)

## Segment G — Opening sequence (plan phases 1–2)
- [ ] G1 `overflow-x: clip` on page wrappers + `usePinnedScene.ts`
- [ ] G2 M2 docking hero card, Genesis → Origin
- [ ] G3 First screen: name, plain role, "VIEW MISSIONS" button
- [ ] G4 Preloader once per session
- [ ] G5 M7 progress block behind the nav

## Segment H — Signal and wipe (plan phase 3)
- [ ] H1 M3 pinned sky with two statements
- [ ] H2 Point-cloud terrain from `ParticleField.ts`, lazy-loaded (`HeroScene.vue` is currently unused)
- [ ] H3 M6 pinned capsule wipe; move the marquee
- [-] H4 Sunset sky + foreground mountain art

## Segment I — Missions (plan phase 4)
- [ ] I1 M4 fan-out deck with drag, arrows and buttons
- [ ] I2 `/missions/[slug]` case-study pages + `data/missions/*.json`
- [ ] I3 Card-to-page transition, Back restores position
- [-] I4 2–4 real projects

## Segment J — Archive to footer (plan phase 5)
- [ ] J1 M1 `FolderPortal.vue` for Vault and Dossier
- [ ] J2 "SHOW RECORD" button beside click & hold
- [ ] J3 M5 Arsenal wordmark reveal
- [ ] J4 M8 full-width footer wordmark
- [ ] J5 `ScrambleText.vue` + hover sounds
- [-] J6 Vault and dusk balcony art

## Segment E — Polish & docs
- [ ] Update README.md + .agents/AGENTS.md to the new chapter map
- [ ] Refresh asset-manifest.json descriptions
- [x] Remove dead HUD tweens in SectionHero
- [ ] SEO/OG copy for The Drift + noscript fallback for preloader
- [ ] Lighthouse pass

## Segment F — Ship
- [ ] Commit on `feat/the-drift`
- [-] Hosting choice (Vercel / Netlify)
