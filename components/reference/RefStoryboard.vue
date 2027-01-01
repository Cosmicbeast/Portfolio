<script setup lang="ts">
// RefStoryboard: Chapter color rhythm, KPR gap analysis, and M1–M8 signature moves
const props = defineProps<{
  searchQuery: string
}>()

const query = computed(() => props.searchQuery.trim().toLowerCase())

interface ChapterBeat {
  num: string
  name: string
  visitorLearns: string
  bgLabel: string
  bgColor: string
  textColor: string
  scroll: string
  exit: string
}

const chapterBeats: ChapterBeat[] = [
  { num: '0', name: 'Preloader', visitorLearns: 'Whose site this is', bgLabel: 'White', bgColor: '#FFFFFF', textColor: '#000000', scroll: 'Up to 100%', exit: 'Slides up' },
  { num: '1', name: 'Genesis', visitorLearns: 'Name, role, work CTA', bgLabel: 'Lavender', bgColor: '#EAE6F8', textColor: '#000000', scroll: 'Pinned ~100vh', exit: 'M2 card docks' },
  { num: '1b', name: 'Origin', visitorLearns: 'Who Anjishnu is', bgLabel: 'White', bgColor: '#FFFFFF', textColor: '#000000', scroll: 'Free scroll', exit: 'Fade to sunset' },
  { num: '2', name: 'Signal', visitorLearns: 'Approach & real stats', bgLabel: 'Sunset', bgColor: '#C88470', textColor: '#FFFFFF', scroll: 'Pinned ~150vh (M3)', exit: 'M6 capsules' },
  { num: '3', name: 'Missions', visitorLearns: '4 real projects', bgLabel: 'Violet', bgColor: '#DDD8F5', textColor: '#000000', scroll: 'Pinned ~150vh (M4)', exit: 'M1 portal' },
  { num: '4', name: 'Archive Vault', visitorLearns: 'Sets up dossier', bgLabel: 'Night Blue', bgColor: '#1B1D36', textColor: '#FFFFFF', scroll: 'Pinned ~80vh', exit: 'M1 portal' },
  { num: '4b', name: 'Dossier', visitorLearns: 'Experience & awards', bgLabel: 'Dusk Pink', bgColor: '#EAA899', textColor: '#000000', scroll: 'Free + hold/btn', exit: 'M5 lifts away' },
  { num: '5', name: 'Arsenal', visitorLearns: 'Skills by discipline', bgLabel: 'White', bgColor: '#FFFFFF', textColor: '#000000', scroll: 'Pinned ~100vh', exit: 'Cut to black' },
  { num: '6', name: 'Comms Node', visitorLearns: 'Contact form', bgLabel: 'Black', bgColor: '#0B0A12', textColor: '#FFFFFF', scroll: 'Free scroll', exit: 'Continues' },
  { num: '7', name: 'Footer', visitorLearns: 'Links & CV', bgLabel: 'Black', bgColor: '#000000', textColor: '#FFFFFF', scroll: 'M8 rise', exit: 'End' }
]

const gaps = [
  { area: 'Chapter pacing', current: 'Sections mostly scroll past with few pinned stages', target: 'Hold scenes while statements/cards evolve (M1, M3, M4)' },
  { area: 'Transitions', current: 'Only Matrix Wipe is a true chapter bridge', target: 'Every boundary has a designed exit: dock, wipe, portal, lift, rise' },
  { area: 'Artwork density', current: 'Only 2 raster images in public/images (1.4 MB JPG)', target: 'Consistent painted/optimized WebP art across all key chapters' },
  { area: '3D canvas', current: 'HeroScene.vue exists but is unused anywhere', target: 'Lazy-loaded point-cloud terrain inside Signal chapter (M3)' },
  { area: 'Text motion', current: 'No ScrambleText component yet', target: 'Zero-shift decode effect on nav hover & chapter labels (M7)' },
  { area: 'Project depth', current: 'Mission cards show a short summary + GitHub link', target: 'Case-study routes at /missions/[slug] with real visuals' }
]

interface SignatureMove {
  id: string
  title: string
  timestamp: string
  status: 'done' | 'partial' | 'pending'
  where: string
  summary: string
  howToImprove: string
}

const moves: SignatureMove[] = [
  {
    id: 'M1',
    title: 'Folder-tab portal',
    timestamp: 'refer.mp4 14.7–20.4s',
    status: 'pending',
    where: 'Missions → Archive Vault → Dossier',
    summary: 'Next chapter rises tilted in a folder-tab silhouette, straightens, scales to full bleed, and clears its violet tint.',
    howToImprove: 'Build FolderPortal.vue using clip-path + scale + rotate; keep an opacity tint overlay.'
  },
  {
    id: 'M2',
    title: 'Docking hero card',
    timestamp: 'refer.mp4 0.0–2.3s',
    status: 'done',
    where: 'Genesis → Origin',
    summary: 'Shared portrait card shrinks from hero center and lands cleanly in the Origin layout while lavender fades to white.',
    howToImprove: 'Verify resize alignment and swap the flat JPG for a cut-out character + depth sky layer.'
  },
  {
    id: 'M3',
    title: 'Pinned sky + statements',
    timestamp: 'refer.mp4 4.5–6.8s',
    status: 'pending',
    where: 'SectionSignal.vue',
    summary: 'Scene holds while Beat 1 exits, dark mountains rise, craft crosses with a trajectory line, and Beat 2 + stats enter.',
    howToImprove: 'Pin ~150vh and repurpose ParticleField.ts into a lower-right point-cloud terrain.'
  },
  {
    id: 'M4',
    title: 'Fanned mission deck',
    timestamp: 'refer.mp4 9.1–13.6s',
    status: 'pending',
    where: 'SectionMissions.vue',
    summary: 'Hero card shrinks into a fanned curved row with drag, arrows, and center marker opening a case study.',
    howToImprove: 'Use 4 honest large project cards with real screenshots inside FolderTabCard frames.'
  },
  {
    id: 'M5',
    title: 'Wordmark reveal',
    timestamp: 'refer.mp4 21.5–22.7s',
    status: 'pending',
    where: 'Dossier → Arsenal',
    summary: 'Previous scene lifts away to uncover the giant ARSENAL wordmark as 3 discipline cards swing in over the letters.',
    howToImprove: 'Keep cards working as accessible ARIA tabs while giving them visual imagery & Y-axis swing.'
  },
  {
    id: 'M6',
    title: 'Capsule matrix wipe',
    timestamp: 'refer.mp4 7.9s',
    status: 'partial',
    where: 'SectionMatrixWipe.vue',
    summary: 'White vertical capsules expand from thin slots to cover the Signal scene cleanly.',
    howToImprove: 'Pin the wipe and move the crossing marquee bands off this transition so only one idea plays.'
  },
  {
    id: 'M7',
    title: 'HUD micro-details',
    timestamp: 'refer.mp4 throughout',
    status: 'partial',
    where: 'TheHudFrame / HudProgressBar',
    summary: 'Pale progress block behind the nav, theme flips, zero-shift ScrambleText labels, and subtle hover SFX.',
    howToImprove: 'Add ScrambleText.vue (spacer technique) and verify contrast in both light & dark modes.'
  },
  {
    id: 'M8',
    title: 'Footer finale',
    timestamp: 'refer.mp4 23.8–26.1s',
    status: 'partial',
    where: 'TheFooterMonoliths.vue',
    summary: 'Black monolith columns rise over the white/dark canvas; ANJISHNU wordmark spans edge-to-edge.',
    howToImprove: 'Scale the wordmark to full viewport width and ensure crisp link-hover block inversion.'
  }
]

const filteredMoves = computed(() => {
  if (!query.value) return moves
  return moves.filter(
    m =>
      m.id.toLowerCase().includes(query.value) ||
      m.title.toLowerCase().includes(query.value) ||
      m.summary.toLowerCase().includes(query.value) ||
      m.where.toLowerCase().includes(query.value)
  )
})

const filteredGaps = computed(() => {
  if (!query.value) return gaps
  return gaps.filter(
    g =>
      g.area.toLowerCase().includes(query.value) ||
      g.current.toLowerCase().includes(query.value) ||
      g.target.toLowerCase().includes(query.value)
  )
})
</script>

<template>
  <section id="ref-storyboard" class="ref-section">
    <div class="ref-section-head">
      <span class="label-mono ref-kicker">• 02 // STORYBOARD & UPGRADE MAP</span>
      <h2 class="ref-title">Color Rhythm, Gaps & Signature Moves (M1–M8)</h2>
      <p class="ref-desc">
        Synthesized from <code>implementationn.md</code>, <code>task.md</code>, and timestamped moments in
        <code>refer.mp4</code> (27 s recording in repo root).
      </p>
    </div>

    <!-- Color Rhythm Strip -->
    <div class="ref-block">
      <h3 class="ref-subtitle label-mono">Target Chapter Color Rhythm</h3>
      <div class="rhythm-strip">
        <div
          v-for="beat in chapterBeats"
          :key="beat.num"
          class="rhythm-cell"
          :style="{ backgroundColor: beat.bgColor, color: beat.textColor }"
        >
          <span class="rhythm-num">{{ beat.num }}</span>
          <strong class="rhythm-name">{{ beat.name }}</strong>
          <span class="rhythm-bg">{{ beat.bgLabel }}</span>
          <span class="rhythm-meta">{{ beat.scroll }}</span>
          <span class="rhythm-exit">→ {{ beat.exit }}</span>
        </div>
      </div>
    </div>

    <!-- Gap Table -->
    <div v-if="filteredGaps.length" class="ref-block">
      <h3 class="ref-subtitle label-mono">Why It Feels Flat Right Now vs. Target Craft</h3>
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr>
              <th>Area</th>
              <th>Current State</th>
              <th>Target Reference</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="gap in filteredGaps" :key="gap.area">
              <td><strong>{{ gap.area }}</strong></td>
              <td class="muted">{{ gap.current }}</td>
              <td>{{ gap.target }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Signature Moves Grid -->
    <div v-if="filteredMoves.length" class="ref-block">
      <h3 class="ref-subtitle label-mono">Signature Moves Roadmap (Timestamps in refer.mp4)</h3>
      <div class="moves-grid">
        <article v-for="move in filteredMoves" :key="move.id" class="move-card">
          <header class="move-head">
            <div class="move-id-wrap">
              <span class="move-id">{{ move.id }}</span>
              <span class="move-time">{{ move.timestamp }}</span>
            </div>
            <span class="status-pill" :class="`is-${move.status}`">
              {{ move.status.toUpperCase() }}
            </span>
          </header>
          <h4 class="move-title">{{ move.title }}</h4>
          <p class="move-where"><code>{{ move.where }}</code></p>
          <p class="move-summary">{{ move.summary }}</p>
          <div class="move-tip">
            <span class="label-mono tip-label">NEXT STEP</span>
            <p>{{ move.howToImprove }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ref-section {
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
}

.ref-section-head {
  display: flex;
  flex-direction: column;
  gap: 1.0rem;
  border-bottom: 1px solid var(--ref-border);
  padding-bottom: 2.0rem;
}

.ref-kicker {
  color: var(--ref-accent-text);
}

.ref-title {
  font-size: clamp(2.6rem, 4vw, 4.0rem);
  letter-spacing: -0.04em;
  text-transform: uppercase;
  color: var(--ref-text);
}

.ref-desc {
  max-width: 68ch;
  color: var(--ref-muted);
  font-size: 1.5rem;
}

.ref-desc code,
.move-where code {
  font-family: var(--font-mono);
  font-size: 1.2rem;
  color: var(--ref-text);
  background: var(--ref-surface-alt);
  padding: 0.15rem 0.5rem;
  border-radius: 0.4rem;
}

.ref-block {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.ref-subtitle {
  color: var(--ref-text);
  font-size: 1.15rem;
  letter-spacing: 0.14em;
}

.rhythm-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13.5rem, 1fr));
  border-radius: 1.4rem;
  overflow: hidden;
  border: 1px solid var(--ref-border);
}

.rhythm-cell {
  padding: 1.6rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  border-right: 1px solid rgba(128, 128, 128, 0.2);
  border-bottom: 1px solid rgba(128, 128, 128, 0.2);
}

.rhythm-num {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  opacity: 0.65;
}

.rhythm-name {
  font-size: 1.45rem;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.rhythm-bg {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  text-transform: uppercase;
  opacity: 0.78;
}

.rhythm-meta,
.rhythm-exit {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  opacity: 0.75;
  margin-top: 0.2rem;
}

.ref-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  background: var(--ref-surface);
}

.ref-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 1.35rem;
}

.ref-table th,
.ref-table td {
  text-align: left;
  padding: 1.3rem 1.4rem;
  border-bottom: 1px solid var(--ref-border);
  vertical-align: top;
}

.ref-table tr:last-child td {
  border-bottom: none;
}

.ref-table th {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ref-muted);
  background: var(--ref-surface-alt);
}

.muted {
  color: var(--ref-muted);
}

.moves-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(30rem, 1fr));
  gap: 1.4rem;
}

.move-card {
  display: flex;
  flex-direction: column;
  gap: 1.0rem;
  padding: 1.8rem;
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
}

.move-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.8rem;
}

.move-id-wrap {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.move-id {
  font-family: var(--font-mono);
  font-size: 1.2rem;
  font-weight: 700;
  color: #000000;
  background: var(--color-accent-green);
  padding: 0.25rem 0.7rem;
  border-radius: 0.5rem;
}

.move-time {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  color: var(--ref-muted);
}

.status-pill {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.status-pill.is-done {
  background: rgba(192, 251, 80, 0.2);
  color: var(--ref-accent-text);
  border: 1px solid rgba(192, 251, 80, 0.45);
}

.status-pill.is-partial {
  background: rgba(140, 166, 255, 0.18);
  color: var(--ref-blue-text);
  border: 1px solid rgba(140, 166, 255, 0.45);
}

.status-pill.is-pending {
  background: rgba(245, 158, 11, 0.16);
  color: #d97706;
  border: 1px solid rgba(245, 158, 11, 0.35);
}

.move-title {
  font-size: 1.8rem;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  color: var(--ref-text);
}

.move-summary {
  font-size: 1.38rem;
  line-height: 1.55;
  color: var(--ref-muted);
}

.move-tip {
  margin-top: auto;
  padding: 1.0rem 1.2rem;
  border-radius: 0.8rem;
  background: var(--ref-surface-alt);
  border: 1px solid var(--ref-border);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.tip-label {
  font-size: 0.95rem;
  color: var(--ref-accent-text);
}

.move-tip p {
  font-size: 1.28rem;
  color: var(--ref-text);
  line-height: 1.45;
}
</style>
