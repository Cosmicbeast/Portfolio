# The Drift — Task Tracker

Legend: `[ ]` not started · `[/]` in progress · `[x]` done · `[-]` blocked / needs owner input

Order of work: D → A → B → C → E → F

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

## Segment E — Polish & docs
- [ ] Update README.md + .agents/AGENTS.md to the new chapter map
- [ ] Refresh asset-manifest.json descriptions
- [x] Remove dead HUD tweens in SectionHero
- [ ] SEO/OG copy for The Drift + noscript fallback for preloader
- [ ] Lighthouse pass

## Segment F — Ship
- [ ] Commit on `feat/the-drift`
- [-] Hosting choice (Vercel / Netlify)
