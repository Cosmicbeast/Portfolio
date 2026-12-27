# The Drift — Portfolio Plan v2

A cinematic, scroll-driven portfolio for Anjishnu (Cosmicbeast), using the choreography of [kprverse.com](https://kprverse.com/) as its main reference.

This replaces plan v1 (still in git history). Where `.agents/AGENTS.md` lists other component names or phases, **this file wins** until AGENTS.md is updated (Phase 6). Progress is tracked in `task.md`.

**Sources for the KPR notes:** `refer.mp4` (27 s homepage recording; times below refer to it), the live `/about` page, and `guide.md`. Items marked *(guide)* come only from `guide.md` and are not visible in the recording.

---

## 1. Where the site stands

The chapters, HUD, preloader, parallax config and copy exist, and `npm run build` passes. The gap to KPR is mostly in how chapters connect:

| Gap | Evidence in the code | What KPR does |
|---|---|---|
| Chapters scroll past instead of playing out | No `pin` or `position: sticky` in any section | Holds a scene on screen while its content changes |
| Chapters stack with plain edges | Only Matrix Wipe is a real transition | Every chapter change is a designed hand-off |
| The hero card is not carried forward | Origin uses a different asset, `card-signalwright.jpg`, which is missing | The hero image shrinks and becomes a card in the next layout |
| Very little artwork | Only 2 images in `public/images`; the rest are fallbacks | Painted full-screen scenes in every chapter |
| 3D is built but never shown | `HeroScene.vue` is not used by any page or component | A point-cloud terrain drifts through the sky scene |
| No text scramble | No scramble component exists | Text decodes and types on *(guide; typing seen at 22.7 s)* |
| Projects have no depth | Mission cards show a summary and one link | n/a: a portfolio needs this more than KPR does |

---

## 2. Rules for using KPR as a reference

**Borrow the mechanics:** folder-tab masks, pinned scenes, the docking card, card deck, colour rhythm, HUD behaviour, small mono labels against large headlines.

**Do not copy the property:** no KPR characters, artwork, logo, lettering, fonts or written copy. The Drift keeps its own world, palette accents and wolf / relay / signal imagery.

**Leave out:** wallet, mint, NFT gallery, live counters, language switcher, "resolution not supported" gate. The site must work at every size.

**Portfolio first.** KPR can make visitors wait; a recruiter won't. Every effect has to pass these:
1. Name, role and a link to the work are visible on the first screen after the preloader.
2. Missions is one click away at any time.
3. No key information exists only behind a hover, a hold or a sound.

---

## 3. Signature moves to build

Ordered by impact. The first three do most of the work.

### M1 · Folder-tab portal — *KPR 14.7–20.4 s*
The next chapter rises as a folder-shaped window, slightly tilted, over a blank page. It straightens and grows until it fills the screen, while a violet tint clears to full colour. KPR repeats this between its big scenes, which is what makes the site feel like one piece.

- **Use for:** Missions → Archive Vault, and Vault → Dossier.
- **Build:** `components/animation/FolderPortal.vue`, with a slot for the scene. Animate a `clip-path` using the same silhouette as `FolderTabCard`, plus `scale` and `rotate`. Tint is an overlay fading by `opacity`.
- **Note:** `clip-path` is an exception to the "transform and opacity only" rule. If it drops frames on a phone, use a static mask and animate scale only.

### M2 · Docking hero card — *KPR 0–2.3 s*
The hero portrait shrinks from a near full-screen folder card and lands as a small card in the Origin layout. The sky fades to white around it.

- **Use for:** Genesis → Origin.
- **Build:** one shared card element across both sections, moved with GSAP Flip (included in the installed `gsap` package). Origin reuses `hero-protagonist.jpg`, so `card-signalwright.jpg` is no longer needed.

### M3 · Pinned sky with changing statements — *KPR 4.5–6.8 s*
The scene holds. The first statement leaves, dark mountains rise from below, a craft crosses with a thin trajectory line, and a second statement arrives in the opposite corner.

- **Use for:** Signal.
  - Beat 1: "I BUILD SYSTEMS THAT FIND THE SIGNAL IN THE NOISE."
  - Beat 2: "FROM RAW INPUT TO A CLEAR ANSWER.", with the stats counting up.
- **Build:** pin for about 150vh, with one scrubbed timeline. Rework the unused `ParticleField.ts` into a **point-cloud terrain** at lower right. This gives Three.js one clear job.

### M4 · Mission deck — *KPR 9.1–13.6 s*
One large card fills the screen, shrinks into the stack, then the stack fans out into a curved row with a centre marker. The headline and description sit above.

- **Use for:** Missions.
- **Build:** a pinned fan-out, then drag, arrow keys and buttons to move between cards. The centre card opens its case study.
- **Scale it honestly:** KPR has thousands of characters; this has four missions (section 10). Use one large card each and never pad with "CLASSIFIED" duplicates.

### M5 · Wordmark reveal — *KPR 21.5–22.7 s*
The previous scene lifts away to uncover a giant wordmark. Cards swing in on their vertical axis and settle over the letters.

- **Use for:** Dossier → Arsenal. The three discipline cards are the three swinging cards and still act as the existing tabs.

### M6 · Capsule wipe — *KPR 7.9 s*
White vertical capsules grow from thin slots until they cover the screen.

- **Use for:** Signal → Missions. `SectionMatrixWipe.vue` already exists. Pin it, let the capsules cover the Signal scene itself, and move the marquee off this moment so that only one idea plays at a time.

### M7 · HUD details — *throughout*
- **Progress block:** KPR's progress is a pale block growing behind the nav, not a hairline. Change `HudProgressBar` to match.
- **Colour flip:** frame, icons and tabs invert as scenes change. This exists; retime it to the new transitions.
- **Scramble labels:** `ScrambleText.vue` on nav hover and chapter labels only. Reserve the final width to avoid layout shift, and keep the real text readable by screen readers.
- **Hover sounds** *(guide)*: a quiet tick through the existing `useAudio`, only when sound is on.

### M8 · Footer finale — *KPR 23.8–26.1 s*
Black columns rise over the white page, then the wordmark fills the screen edge to edge. Links invert to a solid block on hover. `TheFooterMonoliths.vue` exists; size "ANJISHNU" to the full width and check the reveal.

---

## 4. Chapter storyboard

Background colour alternates on purpose. KPR goes violet → white → sunset → white → violet → night → pink → white → black, and that rhythm stops a long scroll from blurring together.

| # | Chapter | Visitor learns | Background | Scroll behaviour | Exit |
|---|---|---|---|---|---|
| 0 | Preloader | Whose site this is | White | Up to 100%, then enter with or without sound | Slides up |
| 1 | Genesis | Name, role, link to work | Lavender | Pinned, ~100vh | **M2** card docks |
| 1b | Origin | Who Anjishnu is | White | Free scroll | Fade to sunset |
| 2 | Signal | How they work, key numbers | Sunset | Pinned, ~150vh (**M3**) | **M6** capsules |
| 3 | Missions | The projects | White → violet | Pinned, ~150vh (**M4**) | **M1** portal |
| 4 | Archive Vault | Sets up the service record | Night blue | Pinned, ~80vh | **M1** portal |
| 4b | Dossier | Experience, education, awards | Dusk pink | Free scroll, click and hold | **M5** lifts away |
| 5 | Arsenal | Skills | White | Pinned, ~100vh | Hard cut to black |
| 6 | Comms Node | How to make contact | Black | Free scroll | Continues |
| 7 | Footer | Links, CV | Black | **M8** | End |

**Pin budget:** at most 600vh in total. On mobile, pin only Signal and Missions, for about half the distance.

**Changes this makes to current content**
- **First screen:** add "ANJISHNU SRIVASTAVA" and "FULL-STACK & MACHINE LEARNING DEVELOPER" beside "REBUILD THE SIGNAL", plus a "VIEW MISSIONS" button. The hero currently never says whose portfolio it is.
- **Click and hold:** keep it as a bonus, with a visible "SHOW RECORD" button beside it.
- **Preloader:** play it once per session, then skip it on return visits.

---

## 5. Mission case studies

KPR backs its homepage with Journal, Media, Gallery and Protocol pages. The useful equivalent here is one page per project at `/missions/[slug]`.

1. **Header:** folder-tab cover, project name, role, year, stack, live and code links
2. **Problem:** two or three sentences
3. **What I built:** two or three screenshots or a short clip
4. **One hard decision:** what was chosen and why
5. **Result:** a real number or outcome, or leave the section out
6. **Next mission** link

Opening a card grows it into the page header, and Back returns to the same card in the deck. Content lives in `data/missions/*.json`; no CMS. Only real projects get a page: SignaTech, CreditSight AI, Automated Invoice Processing and The Drift. Copy and notes are in section 10.

---

## 6. Artwork

KPR is carried by its paintings, so motion alone won't close the gap. Do not build M1 or M3 to final quality on placeholder gradients. All art must be original, commissioned, or generated with rights to use it, in one consistent painted style.

| Priority | Asset | Used in | Notes |
|---|---|---|---|
| 1 | Hero portrait, cut out from its background | Genesis, Origin | Current JPG is flat. Needs a transparent portrait plus a separate background for depth |
| 1 | Sunset sky | Signal | 2560 px wide |
| 1 | Foreground mountains, transparent | Signal | Rises over the sky |
| 1 | Relay vault, night scene | Archive Vault | Full-screen |
| 2 | Balcony at dusk, 2 layers | Dossier | Character separate from background |
| 2 | Mission covers, one per project | Missions, case studies | Real screenshots in a shared frame are fine |
| 3 | Three discipline cards | Arsenal | Crops of the scenes above work |
| 3 | Share image, 1200×630 | Social links | |

Export as AVIF or WebP with a smaller mobile version. The two current images total about 1.4 MB and should be converted too.

---

## 7. Build phases

Finish and check each phase before starting the next. No new dependencies are needed.

### Phase 1 — Verify and prepare
- Finish the open checks in `task.md` Segment D.
- Replace `overflow-x: hidden` with `overflow-x: clip` on the page wrappers, so sticky positioning can work.
- Add `composables/usePinnedScene.ts`: one place for pinning, scrubbing, mobile distances, reduced motion and cleanup.
- **Done when:** a test pin holds and releases cleanly on desktop and mobile, scrolling both ways.

### Phase 2 — Opening sequence
- M2 docking card, new first-screen content, once-per-session preloader, M7 progress block.
- **Done when:** the card lands in place without a jump at 1440 px and 375 px, including after a resize.

### Phase 3 — Signal and wipe
- M3 pinned sky, point-cloud terrain, M6 capsule wipe.
- Load Three.js only as Signal approaches, and stop rendering when it is off screen.
- **Done when:** the scene plays smoothly in both directions and the first page load does not fetch Three.js.

### Phase 4 — Missions
- M4 deck, `/missions/[slug]` pages, card-to-page transition.
- **Done when:** a visitor can reach any project by mouse, touch or keyboard, and Back restores their place.

### Phase 5 — Archive to footer
- M1 portals, M5 wordmark reveal, M8 footer, scramble labels, hover sounds.
- **Done when:** every row of the storyboard has its designed exit.

### Phase 6 — Polish and ship
- Final art and real content, SEO and share image, docs update, performance and accessibility pass, deploy.
- **Done when:** the checks in section 8 pass on the deployed site.

**If time is short:** ship Phases 1, 2 and 4 with real projects. That is already a strong portfolio; the rest adds spectacle.

---

## 8. Quality bar

| Area | Target |
|---|---|
| Mobile Lighthouse | Performance 80+, Accessibility 95+ |
| Largest Contentful Paint | Under 2.5 s, measured with the preloader on |
| Layout shift | Under 0.1 |
| Motion | No visible stutter on a mid-range phone |
| Reduced motion | No pins, scrubs or scramble; all content visible |
| Keyboard | Deck, tabs, menu, dossier and form all usable, with visible focus |
| No JavaScript | Name, projects and contact still readable |
| Sizes | 320, 375, 768, 1440 and 1920 px; Chrome, Firefox and Safari |

---

## 9. Decisions and content needed from the owner

| Needed | Blocks | Suggested default |
|---|---|---|
| Project screenshots or clips, and what Anjishnu did on CreditSight AI | Phase 4 | Start with a SignaTech clip |
| Where the artwork comes from | Final look of Phases 3 and 5 | Start with the four priority 1 pieces |
| Approval of the copy in section 10 | Phase 2 onwards | Use as written |
| Which contact email to show, and a CV without the phone number | Phase 6 | Hide the CV button until ready |
| Contact form delivery | Phase 6 | Form service, with mailto as fallback |
| Hosting | Phase 6 | Vercel; the URL on the GitHub repo currently returns 404 |

---

## 10. Content sheet (from the résumé)

Source: `resume.pdf`, with project detail from the matching public GitHub repos. Items marked **confirm** are not settled by either source. Phone number and school results stay off the site.

### The story
All three projects do the same thing: take messy real-world input and turn it into something clear. Scanned invoices become records, scattered payment data becomes an explained score, hand signs become speech. That is what "rebuild the signal" means, so the theme now says something true about the work.

This also moves the positioning. The current copy sells a motion and front-end developer; the résumé shows a **full-stack and machine learning developer**. The site itself proves the front-end side.

### Genesis
- **Name:** ANJISHNU SRIVASTAVA
- **Role:** FULL-STACK & MACHINE LEARNING DEVELOPER
- **Headline:** REBUILD THE SIGNAL (unchanged)
- **Tagline:** I turn messy real-world input into software people can use.
- **Buttons:** VIEW MISSIONS · DOWNLOAD CV

### Origin
> I'm Anjishnu, a computer science undergraduate at ABES Institute of Technology and a web developer at Floydschool. I build full-stack and AI applications: systems that read invoices, explain credit risk and translate sign language.

### Signal
- **Statement 1:** I BUILD SYSTEMS THAT FIND THE SIGNAL IN THE NOISE.
- **Statement 2:** FROM RAW INPUT TO A CLEAR ANSWER.
- **Stats** (replace all four placeholders; "99.9% uptime" goes):

| Value | Label | Basis |
|---|---|---|
| 3 | AI SYSTEMS BUILT | The three projects below |
| 3 | ROLES HELD | Floydschool, CodeAlpha, Perservex |
| 3 | COMPETITION PLACINGS | Achievements below |
| 20 | SIGNS IN THE ISL VOCABULARY | `demo-signatech` README |

### Missions
Deck order puts the strongest story first.

| # | Mission | Stack | Card summary | Code |
|---|---|---|---|---|
| 01 | **SignaTech** | Python, MediaPipe, ONNX / TensorFlow Lite, NLP, WebSockets | Translates Indian Sign Language from a webcam into sentences and speech, in real time. | `Cosmicbeast/signatech` |
| 02 | **CreditSight AI** | Next.js, FastAPI, LangGraph, XGBoost, SHAP | Scores credit risk for people without a credit history, and shows the reasons behind each score. | `Cosmicbeast/cred-ai` |
| 03 | **Automated Invoice Processing** | Python, OpenCV, Tesseract OCR, Pandas | Turns invoice images into checked, structured records ready to export. | `Cosmicbeast/Automated-Invoice-Processing` |
| 04 | **The Drift** | Nuxt 3, GSAP, Three.js | This site. | `Cosmicbeast/Portfolio` |

**Case-study notes**

*SignaTech*
- **Problem:** people who sign and people who don't have no shared live channel.
- **Built:** hand tracking → gesture classification → smoothing → sentence building → NLP clean-up → speech.
- **Contribution:** team project. The README credits Anjishnu with backend, NLP, speech and integration; say so on the page.
- **Decision to write up:** smoothing predictions over time so the output doesn't flicker between words.
- **Visual:** a short clip of a sign becoming a sentence. The best demo on the site.

*CreditSight AI*
- **Problem:** lenders can't assess people with no formal credit history.
- **Built:** an XGBoost risk model, four parallel LangGraph agents (UPI, income, rental, behaviour), SHAP explanations, and a dashboard with score gauges, borrower history and lender recommendations.
- **Contribution:** built by Team CredNova for INOUT Hacks 2026. **Confirm** Anjishnu's part.
- **Must state:** it is a prototype trained on synthetic data. Do not present the README's market or impact figures as results.
- **Visual:** the score gauge beside its SHAP reasons.

*Automated Invoice Processing*
- **Problem:** manual invoice entry is slow and error-prone.
- **Built:** image clean-up → OCR → parsing → checks on arithmetic, dates and missing fields → CSV export.
- **Context:** matches the Perservex internship work. **Confirm** they are the same project, and that it can be shown.
- **Visual:** a before-and-after of a scanned invoice and its extracted record.

No project has a measured result yet. Leave the Result block out until there is one, such as accuracy on a test set.

### Archive: service record

| Status | Period | Role | Organisation | Note |
|---|---|---|---|---|
| Active | SEPT 2026 — NOW | Web Developer | Floydschool | Building and maintaining web application features with the development team. |
| Completed | JUN — JUL 2026 | Python Programming Intern | CodeAlpha | Built an OCR and CNN project that recognises text and characters in images. |
| Completed | APR — JUN 2026 | Machine Learning Intern | Perservex | Built an invoice pipeline with OpenCV, Tesseract OCR and Pandas. |
| Active | 2024 — 2028 | B.Tech, Computer Science and Engineering | ABES Institute of Technology | |

Drop the "OPEN SLOT / YOUR TEAM?" row, or move that line to Comms Node.

**New block, "Commendations"**, below the record:
- **Winner, Sensor Technology** — SciTech Fare 1.0, for a smart garbage segregation system
- **2nd place** — Code-e-Baazigar, timed data structures and algorithms contest
- **2nd runner-up, Bug-sense** — Hack-A-Thon-2k26, IMS Ghaziabad, for finding website errors and security vulnerabilities

### Arsenal
Still three cards, so M5 works unchanged. The disciplines change to match the résumé.

| Card | Skills |
|---|---|
| **INTELLIGENCE** | Python, XGBoost, SHAP, LangGraph, OpenCV, Tesseract OCR, TensorFlow Lite, ONNX, NLP |
| **INTERFACE** | JavaScript, React, Next.js, HTML / CSS, Bootstrap, Flutter, UI/UX |
| **SYSTEMS** | FastAPI, WebSockets, Java, C, Data structures and algorithms, OOP, Git |

Vue, Nuxt, GSAP and Three.js appear on The Drift's mission card, where the site is the evidence. Remove Node.js, Data modelling and CI / Deploys unless confirmed. Leave out soft skills; the work should show them.

### Comms and footer
- **LinkedIn:** `https://linkedin.com/in/Anjishnu-srivastava`
- **GitHub:** `https://github.com/cosmicbeast`
- **X:** not on the résumé, so remove it unless there is an account.
- **Email:** the site says `contact@cosmicbeast.dev`; the résumé uses a Gmail address. **Confirm** which one receives mail.
- **CV button:** link a web copy without the phone number.

### Fix before linking to the work
- `Automated-Invoice-Processing`: the README still opens with "Here is your README.md file…" and has "Your Name" as author.
- `cred-ai`: the README describes an API and dashboard that are not in the repo. Add them or link to where they live.
- **Name:** the résumé says "Cred Sight AI", the README "CreditSight AI". Use one everywhere.
- **SignaTech tools:** the résumé lists YOLO; the README describes MediaPipe. Match them.
- **Résumé summary:** it mentions document classification, but no listed project covers it.
- **SciTech Fare:** check whether the event name is spelled "Fair".
