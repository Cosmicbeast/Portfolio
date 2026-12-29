<script setup lang="ts">
// RefMotionLab: Interactive micro-demos plus parallax-config.json & reference-spec animation matrices
import FolderTabCard from '~/components/cards/FolderTabCard.vue'
import parallaxConfig from '~/data/parallax-config.json'
import referenceSpec from '~/reference-spec.json'

const props = defineProps<{
  searchQuery: string
}>()

const query = computed(() => props.searchQuery.trim().toLowerCase())

// --- Demo 1: Zero-shift ScrambleText (spacer technique) ---
const SCRAMBLE_TARGET = 'BECOME A SIGNALWRIGHT'
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*'
const scrambleOutput = ref(SCRAMBLE_TARGET)
let scrambleTimer: ReturnType<typeof setInterval> | null = null

const runScramble = () => {
  if (!import.meta.client) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scrambleOutput.value = SCRAMBLE_TARGET
    return
  }
  if (scrambleTimer) clearInterval(scrambleTimer)
  let frame = 0
  const maxFrames = SCRAMBLE_TARGET.length * 2
  scrambleTimer = setInterval(() => {
    frame++
    const resolved = Math.floor(frame / 2)
    scrambleOutput.value = SCRAMBLE_TARGET.split('')
      .map((char, idx) => {
        if (char === ' ') return ' '
        if (idx < resolved) return char
        return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
      })
      .join('')
    if (frame >= maxFrames && scrambleTimer) {
      clearInterval(scrambleTimer)
      scrambleTimer = null
      scrambleOutput.value = SCRAMBLE_TARGET
    }
  }, 32)
}

// --- Demo 2: Click & Hold Radar Ring ---
const HOLD_DURATION_MS = 1500
const holdProgress = ref(0)
const holdUnlocked = ref(false)
let holdRaf: number | null = null
let holdStart = 0

const stopHold = () => {
  if (holdRaf !== null && import.meta.client) {
    cancelAnimationFrame(holdRaf)
    holdRaf = null
  }
  if (!holdUnlocked.value) holdProgress.value = 0
}

const startHold = () => {
  if (!import.meta.client) return
  holdUnlocked.value = false
  holdStart = performance.now()
  const step = (now: number) => {
    const pct = Math.min(1, (now - holdStart) / HOLD_DURATION_MS)
    holdProgress.value = pct
    if (pct >= 1) {
      holdUnlocked.value = true
      holdRaf = null
    } else {
      holdRaf = requestAnimationFrame(step)
    }
  }
  holdRaf = requestAnimationFrame(step)
}

const resetHold = () => {
  stopHold()
  holdUnlocked.value = false
  holdProgress.value = 0
}

const ringCircumference = 2 * Math.PI * 38
const ringDashOffset = computed(() => ringCircumference * (1 - holdProgress.value))

// --- Demo 3: Capsule Wipe replay ---
const wipeActive = ref(false)
let wipeTimer: ReturnType<typeof setTimeout> | null = null

const replayWipe = () => {
  wipeActive.value = false
  if (wipeTimer) clearTimeout(wipeTimer)
  wipeTimer = setTimeout(() => {
    wipeActive.value = true
  }, 60)
}

// --- Demo 4: Audio Waveform Toggle ---
const audioDemoOn = ref(true)

// --- Parallax & Animation Matrices ---
const parallaxSections = computed(() => {
  const sections = parallaxConfig.parallax.sections
  if (!query.value) return sections
  return sections
    .map(sec => ({
      ...sec,
      layers: sec.layers.filter(
        l =>
          sec.sectionId.toLowerCase().includes(query.value) ||
          l.id.toLowerCase().includes(query.value) ||
          l.target.toLowerCase().includes(query.value) ||
          l.type.toLowerCase().includes(query.value)
      )
    }))
    .filter(sec => sec.layers.length > 0)
})

const specAnimations = computed(() => {
  const anims = referenceSpec.animations
  if (!query.value) return anims
  return anims.filter(
    a =>
      a.id.toLowerCase().includes(query.value) ||
      a.trigger.toLowerCase().includes(query.value) ||
      a.target.toLowerCase().includes(query.value) ||
      a.easing.toLowerCase().includes(query.value)
  )
})

const formatObj = (obj: Record<string, unknown> | undefined) => {
  if (!obj) return '—'
  return Object.entries(obj)
    .map(([k, v]) => `${k}: ${String(v)}`)
    .join(', ')
}

onUnmounted(() => {
  if (scrambleTimer) clearInterval(scrambleTimer)
  if (wipeTimer) clearTimeout(wipeTimer)
  stopHold()
})
</script>

<template>
  <section id="ref-motion" class="ref-section">
    <div class="ref-section-head">
      <span class="label-mono ref-kicker">• 04 // MOTION & INTERACTION LAB</span>
      <h2 class="ref-title">Live Micro-Demos, Parallax & Animation Specs</h2>
      <p class="ref-desc">
        Interact with each signature mechanic directly below, then inspect every layer in
        <code>data/parallax-config.json</code> and <code>reference-spec.json</code>.
      </p>
    </div>

    <!-- Interactive Demos Grid -->
    <div class="demos-grid">
      <!-- Real FolderTabCard component -->
      <div class="demo-card demo-card--tall">
        <div class="demo-head">
          <span class="label-mono">LIVE COMPONENT</span>
          <span class="demo-tag">FolderTabCard.vue</span>
        </div>
        <div class="demo-stage demo-stage--card">
          <FolderTabCard
            badge="• SIGNAL CARD // 001"
            image="/images/hero-protagonist.jpg"
            alt="Preview of FolderTabCard tilt interaction"
          />
        </div>
        <p class="demo-caption">Move your cursor across the card to test the 3D tilt, clip-path notch, and inner rim.</p>
      </div>

      <!-- ScrambleText demo -->
      <div class="demo-card">
        <div class="demo-head">
          <span class="label-mono">M7 // ZERO-SHIFT SCRAMBLE</span>
          <span class="demo-tag">Spacer Technique</span>
        </div>
        <div class="demo-stage">
          <button
            type="button"
            class="scramble-box"
            @mouseenter="runScramble"
            @click="runScramble"
          >
            <span class="scramble-spacer" aria-hidden="true">{{ SCRAMBLE_TARGET }}</span>
            <span class="scramble-live">{{ scrambleOutput }}</span>
          </button>
        </div>
        <p class="demo-caption">Hover or click to replay. The invisible spacer locks exact box width so siblings never shift.</p>
      </div>

      <!-- Link hover fill demo -->
      <div class="demo-card">
        <div class="demo-head">
          <span class="label-mono">M8 // SLIDING FILL</span>
          <span class="demo-tag">LinkHoverFill</span>
        </div>
        <div class="demo-stage demo-stage--col">
          <button type="button" class="hover-fill-link">
            <span class="hover-fill-bg" aria-hidden="true" />
            <span class="hover-fill-label">MISSIONS // 03 ↗</span>
          </button>
          <button type="button" class="hover-fill-link">
            <span class="hover-fill-bg is-accent" aria-hidden="true" />
            <span class="hover-fill-label">OPEN A CHANNEL ↗</span>
          </button>
        </div>
        <p class="demo-caption">Hover to test left-to-right GPU fill inversion using <code>translateX(-101%) → 0%</code>.</p>
      </div>

      <!-- Click & Hold Radar -->
      <div class="demo-card">
        <div class="demo-head">
          <span class="label-mono">DOSSIER TRIGGER</span>
          <span class="demo-tag">Click & Hold (1.5s)</span>
        </div>
        <div class="demo-stage">
          <button
            type="button"
            class="reticle-btn"
            :class="{ 'is-unlocked': holdUnlocked }"
            @pointerdown="startHold"
            @pointerup="stopHold"
            @pointerleave="stopHold"
            @pointercancel="stopHold"
            @click="holdUnlocked ? resetHold() : undefined"
          >
            <svg viewBox="0 0 90 90" class="reticle-svg" aria-hidden="true">
              <circle cx="45" cy="45" r="38" class="reticle-track" />
              <circle
                cx="45"
                cy="45"
                r="38"
                class="reticle-progress"
                :stroke-dasharray="ringCircumference"
                :stroke-dashoffset="ringDashOffset"
              />
            </svg>
            <span class="reticle-label">
              {{ holdUnlocked ? 'UNLOCKED' : 'HOLD' }}
            </span>
          </button>
        </div>
        <p class="demo-caption">Hold for 1.5s to fill the SVG ring. Click once unlocked to reset.</p>
      </div>

      <!-- Capsule Wipe Replay -->
      <div class="demo-card">
        <div class="demo-head">
          <span class="label-mono">M6 // CAPSULE WIPE</span>
          <button type="button" class="mini-btn" @click="replayWipe">REPLAY</button>
        </div>
        <div class="demo-stage demo-stage--wipe" :class="{ 'is-active': wipeActive }">
          <span
            v-for="n in 8"
            :key="n"
            class="wipe-capsule"
            :style="{ transitionDelay: `${(n - 1) * 45}ms` }"
          />
        </div>
        <p class="demo-caption">8 staggered vertical capsule columns sweeping upward on scroll scrub.</p>
      </div>

      <!-- Audio Waveform Preview -->
      <div class="demo-card">
        <div class="demo-head">
          <span class="label-mono">HUD // AUDIO BARS</span>
          <button type="button" class="mini-btn" @click="audioDemoOn = !audioDemoOn">
            {{ audioDemoOn ? 'PAUSE' : 'PLAY' }}
          </button>
        </div>
        <div class="demo-stage">
          <div class="audio-demo" :class="{ 'is-playing': audioDemoOn }" aria-label="Audio waveform demo">
            <span v-for="b in 5" :key="b" class="audio-bar" :style="{ animationDelay: `${b * 120}ms` }" />
            <span class="audio-code">[01]</span>
          </div>
        </div>
        <p class="demo-caption">Left-rail indicator style showing live ambient Web Audio status.</p>
      </div>
    </div>

    <!-- Parallax Config Matrix -->
    <div v-if="parallaxSections.length" class="ref-block">
      <h3 class="ref-subtitle label-mono">
        Active Parallax Layers (<code>data/parallax-config.json</code>)
      </h3>
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr>
              <th>Section</th>
              <th>Layer Target</th>
              <th>Type</th>
              <th>Speed / Scrub</th>
              <th>From → To</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="sec in parallaxSections" :key="sec.sectionId">
              <tr v-for="layer in sec.layers" :key="`${sec.sectionId}-${layer.id}`">
                <td><code>#{{ sec.sectionId }}</code></td>
                <td><code>{{ layer.target }}</code></td>
                <td class="muted">{{ layer.type }}</td>
                <td><code>{{ layer.speed }}</code> / <code>{{ 'scrub' in layer ? layer.scrub : sec.scrub }}</code></td>
                <td>
                  <code>{{ formatObj('from' in layer ? (layer.from as Record<string, unknown>) : undefined) }}</code>
                  →
                  <code>{{ formatObj(layer.to as Record<string, unknown>) }}</code>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Spec Animations List -->
    <div v-if="specAnimations.length" class="ref-block">
      <h3 class="ref-subtitle label-mono">
        Reference Animation Specs (<code>reference-spec.json</code>)
      </h3>
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr>
              <th>Animation ID</th>
              <th>Trigger</th>
              <th>Target</th>
              <th>Duration / Ease</th>
              <th>Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="anim in specAnimations" :key="anim.id">
              <td><code>{{ anim.id }}</code></td>
              <td><span class="trigger-pill">{{ anim.trigger }}</span></td>
              <td><code>{{ anim.target }}</code></td>
              <td><code>{{ anim.duration }}</code> · {{ anim.easing }}</td>
              <td class="muted">{{ anim.viewportBehavior }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ref-section {
  display: flex;
  flex-direction: column;
  gap: 3.4rem;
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
  max-width: 70ch;
  color: var(--ref-muted);
  font-size: 1.5rem;
}

.ref-desc code,
.ref-subtitle code {
  font-family: var(--font-mono);
  font-size: 1.2rem;
  color: var(--ref-text);
  background: var(--ref-surface-alt);
  padding: 0.15rem 0.5rem;
  border-radius: 0.4rem;
}

.demos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(30rem, 1fr));
  gap: 1.6rem;
}

.demo-card {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  padding: 1.8rem;
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
}

.demo-card--tall {
  grid-row: span 2;
}

.demo-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.8rem;
}

.demo-tag {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  color: var(--ref-muted);
}

.mini-btn {
  padding: 0.35rem 0.9rem;
  border-radius: 9999px;
  border: 1px solid var(--ref-border);
  background: var(--ref-surface-alt);
  color: var(--ref-text);
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.mini-btn:hover {
  background: var(--color-accent-green);
  color: #000000;
  border-color: var(--color-accent-green);
}

.demo-stage {
  flex: 1;
  min-height: 14rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.6rem;
  border-radius: 1.0rem;
  background: var(--ref-surface-alt);
  border: 1px solid var(--ref-border);
  overflow: hidden;
}

.demo-stage--card {
  padding: 2.0rem;
}

.demo-stage--col {
  flex-direction: column;
  align-items: stretch;
  gap: 1.0rem;
}

.demo-caption {
  font-size: 1.28rem;
  color: var(--ref-muted);
  line-height: 1.45;
}

.demo-caption code {
  font-family: var(--font-mono);
  font-size: 1.1rem;
  color: var(--ref-text);
}

/* Scramble demo */
.scramble-box {
  position: relative;
  display: inline-grid;
  padding: 1.2rem 1.8rem;
  border-radius: 0.8rem;
  border: 1px solid var(--ref-border);
  background: var(--ref-bg);
  color: var(--ref-text);
  font-family: var(--font-mono);
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.scramble-spacer {
  visibility: hidden;
  grid-area: 1 / 1;
}

.scramble-live {
  grid-area: 1 / 1;
}

/* Link hover fill demo */
.hover-fill-link {
  position: relative;
  width: 100%;
  padding: 1.1rem 1.6rem;
  border: 1px solid var(--ref-border);
  border-radius: 0.6rem;
  overflow: hidden;
  text-align: left;
  font-family: var(--font-mono);
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ref-text);
}

.hover-fill-bg {
  position: absolute;
  inset: 0;
  background: var(--ref-text);
  transform: translateX(-101%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 0;
}

.hover-fill-bg.is-accent {
  background: var(--color-accent-green);
}

.hover-fill-label {
  position: relative;
  z-index: 1;
  transition: color 0.3s ease;
}

.hover-fill-link:hover .hover-fill-bg {
  transform: translateX(0);
}

.hover-fill-link:hover .hover-fill-label {
  color: var(--ref-bg);
}

.hover-fill-link:hover .hover-fill-bg.is-accent + .hover-fill-label {
  color: #000000;
}

/* Click & Hold reticle demo */
.reticle-btn {
  position: relative;
  width: 9.6rem;
  height: 9.6rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  touch-action: none;
}

.reticle-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.reticle-track {
  fill: none;
  stroke: var(--ref-border);
  stroke-width: 3;
}

.reticle-progress {
  fill: none;
  stroke: var(--color-accent-green);
  stroke-width: 3.5;
  stroke-linecap: round;
}

.reticle-btn.is-unlocked .reticle-progress {
  stroke: var(--color-accent-blue);
}

.reticle-label {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--ref-text);
}

/* Capsule Wipe Demo */
.demo-stage--wipe {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 0.6rem;
  padding: 0.8rem;
  align-items: stretch;
  background: linear-gradient(180deg, #c88470, #683642);
}

.wipe-capsule {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 9999px;
  background: #ffffff;
  transform: translateY(105%) scaleX(0.45);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.demo-stage--wipe.is-active .wipe-capsule {
  transform: translateY(0) scaleX(1);
}

/* Audio bars demo */
.audio-demo {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.audio-bar {
  display: block;
  width: 0.35rem;
  height: 2.4rem;
  border-radius: 9999px;
  background: var(--color-accent-green);
  transform: scaleY(0.25);
  transform-origin: center;
}

.audio-demo.is-playing .audio-bar {
  animation: waveBar 0.9s ease-in-out infinite alternate;
}

.audio-code {
  margin-left: 0.6rem;
  font-family: var(--font-mono);
  font-size: 1.15rem;
  color: var(--ref-text);
}

@keyframes waveBar {
  from {
    transform: scaleY(0.22);
  }
  to {
    transform: scaleY(1);
  }
}

/* Tables */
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
  font-size: 1.28rem;
}

.ref-table th,
.ref-table td {
  text-align: left;
  padding: 1.1rem 1.3rem;
  border-bottom: 1px solid var(--ref-border);
  vertical-align: top;
}

.ref-table tr:last-child td {
  border-bottom: none;
}

.ref-table th {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ref-muted);
  background: var(--ref-surface-alt);
}

.ref-table code {
  font-family: var(--font-mono);
  font-size: 1.12rem;
}

.trigger-pill {
  display: inline-block;
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  background: rgba(140, 166, 255, 0.18);
  color: var(--ref-blue-text);
  font-family: var(--font-mono);
  font-size: 0.95rem;
}

.muted {
  color: var(--ref-muted);
}

@media (max-width: 900px) {
  .demo-card--tall {
    grid-row: span 1;
  }
}
</style>
