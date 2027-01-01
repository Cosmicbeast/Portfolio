<script setup lang="ts">
// SectionArchiveDossier: Chapter 04B dusk overlook with chamfered portrait cards,
// smooth rAF click & hold decrypt reticle (plus SHOW RECORD button), and decrypted timeline console
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AssetSlot from '~/components/ui/AssetSlot.vue'
import { useStoryState } from '~/composables/useStoryState'
import { useParallax } from '~/composables/useParallax'
import storyData from '~/data/story.json'

const archive = storyData.chapters.archive
const entries = archive.entries as Array<
  (typeof archive.entries)[number] & { status: 'completed' | 'active' }
>
const { commendations, commendationsTitle, statusLabels } = archive

const sectionRef = ref<HTMLElement | null>(null)
const holdProgress = ref(0)
const isHolding = ref(false)
const holdUnlocked = ref(false)
const justUnlocked = ref(false)

const HOLD_DURATION_MS = 1200
const DECAY_MULTIPLIER = 2.0
const RING_RADIUS = 43
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

let rafId: number | null = null
let lastFrameTime = 0
let shockwaveTimer: ReturnType<typeof setTimeout> | null = null

const { setChapter, setTheme } = useStoryState()
const { initSectionParallax } = useParallax()
let ctx: gsap.Context | null = null

const formattedPercent = computed(() => String(Math.round(holdProgress.value)).padStart(2, '0'))
const ringDashOffset = computed(
  () => RING_CIRCUMFERENCE - (RING_CIRCUMFERENCE * holdProgress.value) / 100
)

const promptText = computed(() => {
  if (holdUnlocked.value) return archive.unlockedLabel
  if (isHolding.value) return archive.decryptingLabel
  return archive.prompt
})

const pad = (n: number) => String(n).padStart(2, '0')

const stopLoop = () => {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

const completeUnlock = () => {
  stopLoop()
  holdProgress.value = 100
  isHolding.value = false
  if (holdUnlocked.value) return
  holdUnlocked.value = true
  justUnlocked.value = true
  if (shockwaveTimer) clearTimeout(shockwaveTimer)
  shockwaveTimer = setTimeout(() => {
    justUnlocked.value = false
  }, 900)
}

const stepHold = (now: number) => {
  const dt = lastFrameTime ? Math.min(now - lastFrameTime, 64) : 16
  lastFrameTime = now

  if (isHolding.value) {
    holdProgress.value = Math.min(100, holdProgress.value + (dt / HOLD_DURATION_MS) * 100)
    if (holdProgress.value >= 100) {
      completeUnlock()
      return
    }
    rafId = requestAnimationFrame(stepHold)
  } else {
    holdProgress.value = Math.max(
      0,
      holdProgress.value - (dt / HOLD_DURATION_MS) * 100 * DECAY_MULTIPLIER
    )
    if (holdProgress.value <= 0) {
      holdProgress.value = 0
      stopLoop()
      return
    }
    rafId = requestAnimationFrame(stepHold)
  }
}

const startHold = () => {
  if (holdUnlocked.value || isHolding.value) return
  isHolding.value = true
  lastFrameTime = performance.now()
  if (rafId === null) rafId = requestAnimationFrame(stepHold)
}

const cancelHold = () => {
  if (holdUnlocked.value || !isHolding.value) return
  isHolding.value = false
  lastFrameTime = performance.now()
  if (rafId === null && holdProgress.value > 0) rafId = requestAnimationFrame(stepHold)
}

const onPointerDown = (e: PointerEvent) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return
  startHold()
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key !== ' ' && e.key !== 'Enter') return
  e.preventDefault()
  // Ignore OS key-repeat events so holding Space/Enter finishes smoothly
  if (e.repeat) return
  startHold()
}

const onKeyUp = (e: KeyboardEvent) => {
  if (e.key !== ' ' && e.key !== 'Enter') return
  cancelHold()
}

// Plain-click alternative to the hold gesture
const showRecord = () => {
  completeUnlock()
}

const refreshScroll = () => {
  ScrollTrigger.refresh()
}

// Refresh once layout grows and again after the enter transition finishes
watch(holdUnlocked, async () => {
  await nextTick()
  refreshScroll()
})

const commendationAccent = (index: number) => {
  if (index === 0) return 'gold'
  if (index === 1) return 'blue'
  return 'green'
}

onMounted(() => {
  if (!import.meta.client || !sectionRef.value) return

  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => {
        setChapter('archive')
        setTheme('dark')
      },
      onEnterBack: () => {
        setChapter('archive')
        setTheme('dark')
      },
      onLeave: () => {
        setChapter('arsenal')
        setTheme('light')
      },
      onLeaveBack: () => {
        setChapter('archive')
        setTheme('dark')
      }
    })

    // Layered depth parallax driven by parallax-config.json
    initSectionParallax('chapter-archive-dossier', sectionRef.value)
  }, sectionRef.value)
})

onUnmounted(() => {
  stopLoop()
  if (shockwaveTimer) clearTimeout(shockwaveTimer)
  ctx?.revert()
})
</script>

<template>
  <section
    id="chapter-archive-dossier"
    ref="sectionRef"
    class="stage-overlook"
    aria-label="Chapter 04B: Archive Dossier"
  >
    <!-- Full-Bleed Dusk Overlook Backdrop -->
    <div class="overlook-bg" aria-hidden="true">
      <div class="overlook-bg-image">
        <AssetSlot
          asset-id="asset_bg_balcony_sunset"
          filename="archive-overlook-bg.jpg"
          aspect-ratio="16 / 9"
          alt=""
          loading="lazy"
        >
          <div class="overlook-bg-fallback" />
        </AssetSlot>
      </div>
      <div class="overlook-vignette" />
      <div class="overlook-dust" />
      <div class="dossier-watermark-wrap">
        <span class="dossier-watermark">{{ archive.dossierWatermark }}</span>
      </div>
    </div>

    <div class="overlook-inner">
      <!-- Header Info -->
      <div class="overlook-header text-center">
        <div class="overlook-header__meta">
          <span class="label-mono text-white">{{ archive.dossierIndex }}</span>
          <span
            class="telemetry-mono dossier-state-pill"
            :class="{ 'is-unlocked': holdUnlocked }"
          >
            <span class="dossier-state-dot" aria-hidden="true" />
            {{ holdUnlocked ? archive.dossierClearance : archive.dossierLockedLabel }}
          </span>
        </div>
        <h2 class="display-h2 overlook-title text-white">
          {{ archive.dossierTagline }}
        </h2>
      </div>

      <!-- Balcony Overlook Interactive Stage -->
      <div class="overlook-stage-canvas">
        <div class="overlook-sightline" aria-hidden="true" />

        <!-- Left Midground Portrait Card: Relay Sentinel -->
        <figure class="overlook-character-bg dossier-portrait dossier-portrait--sentinel">
          <div class="portrait-frame">
            <AssetSlot
              asset-id="asset_faction_silver_warrior"
              filename="archive-sentinel.jpg"
              aspect-ratio="2 / 3"
              alt="Relay Sentinel holding a glowing energy conduit staff"
              loading="lazy"
              object-position="center 18%"
            >
              <svg viewBox="0 0 240 360" fill="none" class="portrait-fallback" aria-hidden="true">
                <rect width="240" height="360" fill="#1F1933" />
                <circle cx="120" cy="115" r="42" fill="#E8E2F2" />
                <path d="M72 190 L168 190 L190 360 L50 360 Z" fill="#141022" />
                <line x1="176" y1="36" x2="176" y2="360" stroke="#8CA6FF" stroke-width="3" />
                <circle cx="176" cy="36" r="10" fill="#C0FB50" />
              </svg>
            </AssetSlot>
            <div class="portrait-scrim" aria-hidden="true" />
            <figcaption class="portrait-caption">
              <span class="telemetry-mono portrait-index">// 01</span>
              <span class="label-mono portrait-name">{{ archive.sentinelLabel }}</span>
            </figcaption>
          </div>
          <svg
            class="portrait-border-svg"
            viewBox="0 0 200 300"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="1,1 199,1 199,274 176,299 1,299"
              stroke="rgba(140, 166, 255, 0.55)"
              stroke-width="1.5"
              vector-effect="non-scaling-stroke"
            />
          </svg>
        </figure>

        <!-- Right Foreground Portrait Card: Archive Courier -->
        <figure class="overlook-character-fg dossier-portrait dossier-portrait--courier">
          <div class="portrait-frame portrait-frame--courier">
            <AssetSlot
              asset-id="asset_faction_pink_leader"
              filename="archive-courier.jpg"
              aspect-ratio="3 / 4"
              alt="Archive Courier wearing a dark techwear jacket with a glowing lime collar"
              loading="lazy"
              object-position="center 18%"
            >
              <svg viewBox="0 0 280 373" fill="none" class="portrait-fallback" aria-hidden="true">
                <defs>
                  <linearGradient id="pinkLeaderHair" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#FF7597" />
                    <stop offset="100%" stop-color="#B23B68" />
                  </linearGradient>
                </defs>
                <rect width="280" height="373" fill="#22172B" />
                <circle cx="140" cy="122" r="44" fill="#F8E5D8" />
                <path d="M98 112 C90 58, 182 40, 192 102 C172 112, 110 122, 98 112 Z" fill="url(#pinkLeaderHair)" />
                <path d="M84 196 L196 196 L216 373 L64 373 Z" fill="#14111E" />
                <rect x="118" y="182" width="44" height="8" rx="4" fill="#C0FB50" />
              </svg>
            </AssetSlot>
            <div class="portrait-scrim" aria-hidden="true" />
            <figcaption class="portrait-caption">
              <span class="telemetry-mono portrait-index portrait-index--lime">// 02</span>
              <span class="label-mono portrait-name">{{ archive.courierLabel }}</span>
            </figcaption>
          </div>
          <svg
            class="portrait-border-svg"
            viewBox="0 0 300 400"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="1,1 299,1 299,368 270,399 1,399"
              stroke="rgba(192, 251, 80, 0.58)"
              stroke-width="1.5"
              vector-effect="non-scaling-stroke"
            />
          </svg>
        </figure>

        <!-- Center Click & Hold Decrypt Reticle -->
        <div class="reticle-anchor">
          <span
            v-if="justUnlocked"
            class="reticle-shockwave"
            aria-hidden="true"
          />
          <button
            type="button"
            class="click-hold-reticle"
            :class="{
              'is-holding': isHolding,
              'is-unlocked': holdUnlocked
            }"
            :aria-label="holdUnlocked ? 'Service dossier decrypted' : 'Click and hold to decrypt the service dossier'"
            :aria-pressed="holdUnlocked"
            @pointerdown="onPointerDown"
            @pointerup="cancelHold"
            @pointercancel="cancelHold"
            @pointerleave="cancelHold"
            @keydown="onKeyDown"
            @keyup="onKeyUp"
            @contextmenu.prevent
          >
            <!-- Outer Ambient Ring & Rotating Compass -->
            <svg viewBox="0 0 120 120" class="reticle-outer-svg" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r="57"
                stroke="rgba(255, 255, 255, 0.24)"
                stroke-width="0.9"
                stroke-dasharray="4 6"
                fill="none"
                class="reticle-compass"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="rgba(255, 255, 255, 0.14)"
                stroke-width="2"
                stroke-dasharray="1 5.8"
                fill="none"
              />
            </svg>

            <!-- Inner Progress Ring -->
            <svg viewBox="0 0 100 100" class="reticle-svg" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                :r="RING_RADIUS"
                stroke="rgba(255, 255, 255, 0.2)"
                stroke-width="1.5"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                :r="RING_RADIUS"
                stroke="#C0FB50"
                stroke-width="3"
                stroke-linecap="round"
                fill="none"
                :stroke-dasharray="RING_CIRCUMFERENCE"
                :stroke-dashoffset="ringDashOffset"
                transform="rotate(-90 50 50)"
                class="reticle-progress-arc"
              />
              <line x1="50" y1="12" x2="50" y2="18" stroke="rgba(255,255,255,0.5)" stroke-width="1" />
              <line x1="50" y1="82" x2="50" y2="88" stroke="rgba(255,255,255,0.5)" stroke-width="1" />
              <line x1="12" y1="50" x2="18" y2="50" stroke="rgba(255,255,255,0.5)" stroke-width="1" />
              <line x1="82" y1="50" x2="88" y2="50" stroke="rgba(255,255,255,0.5)" stroke-width="1" />
            </svg>

            <span class="reticle-percent telemetry-mono">{{ formattedPercent }}%</span>
            <span class="reticle-prompt label-mono">{{ promptText }}</span>
          </button>
        </div>
      </div>

      <!-- Accessible Plain-Click Alternative -->
      <button
        v-if="!holdUnlocked"
        type="button"
        class="label-mono dossier-show"
        @click="showRecord"
      >
        {{ archive.showLabel }} <span aria-hidden="true">↗</span>
      </button>

      <!-- Decrypted Service Record Console (collapsed until unlocked) -->
      <Transition name="dossier-reveal" @after-enter="refreshScroll">
        <div v-if="holdUnlocked" class="dossier-console">
          <!-- Folder-Tab Header Bar -->
          <div class="dossier-console__head">
            <div class="dossier-console__title-group">
              <span class="telemetry-mono dossier-console__label">{{ archive.dossierHeaderLabel }}</span>
              <span class="telemetry-mono dossier-console__clearance">
                <span class="dossier-state-dot" aria-hidden="true" />
                {{ archive.dossierClearance }}
              </span>
            </div>
            <span class="telemetry-mono dossier-console__counts">
              {{ pad(entries.length) }} ENTRIES · {{ pad(commendations.length) }} COMMENDATIONS
            </span>
          </div>

          <!-- Illuminated Vertical Timeline -->
          <ol class="dossier-timeline" aria-label="Service record">
            <li
              v-for="(entry, i) in entries"
              :key="`${entry.period}-${i}`"
              class="timeline-item"
              :class="`is-${entry.status}`"
              :style="{ '--entry-delay': `${i * 0.08}s` }"
            >
              <span class="timeline-node" aria-hidden="true" />
              <article class="timeline-card">
                <div class="timeline-card__top">
                  <div class="timeline-card__meta">
                    <span class="telemetry-mono timeline-card__id">REC-{{ pad(i + 1) }}</span>
                    <span class="telemetry-mono timeline-card__period">{{ entry.period }}</span>
                  </div>
                  <span
                    class="label-mono dossier-status"
                    :class="`dossier-status--${entry.status}`"
                  >
                    <span class="dossier-status__dot" aria-hidden="true" />
                    {{ statusLabels[entry.status] }}
                  </span>
                </div>

                <div class="timeline-card__body">
                  <h3 class="timeline-card__role">{{ entry.role }}</h3>
                  <span class="telemetry-mono timeline-card__org">@ {{ entry.org }}</span>
                  <p v-if="entry.note" class="timeline-card__note">{{ entry.note }}</p>
                </div>
              </article>
            </li>
          </ol>

          <!-- Ranked Commendations Showcase -->
          <div class="commendations-section">
            <div class="commendations-head">
              <h3 class="label-mono commendations-title">{{ commendationsTitle }}</h3>
              <span class="commendations-rule" aria-hidden="true" />
            </div>

            <ul class="dossier-commendations">
              <li
                v-for="(item, idx) in commendations"
                :key="item.event"
                class="commendation-card"
                :class="`commendation-card--${commendationAccent(idx)}`"
                :style="{ '--entry-delay': `${(entries.length + idx) * 0.08}s` }"
              >
                <div class="commendation-card__top">
                  <span class="telemetry-mono commendation-rank">0{{ idx + 1 }}</span>
                  <svg
                    viewBox="0 0 36 36"
                    fill="none"
                    class="commendation-emblem"
                    aria-hidden="true"
                  >
                    <polygon
                      points="18,2 32,10 32,26 18,34 4,26 4,10"
                      stroke="currentColor"
                      stroke-width="1.5"
                      fill="rgba(255, 255, 255, 0.04)"
                    />
                    <circle cx="18" cy="18" r="5" fill="currentColor" />
                  </svg>
                </div>
                <span class="label-mono commendation-place">{{ item.place }}</span>
                <span class="telemetry-mono commendation-event">{{ item.event }}</span>
                <p class="commendation-note">{{ item.note }}</p>
              </li>
            </ul>
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.stage-overlook {
  position: relative;
  min-height: 120vh;
  background: linear-gradient(180deg, #1D1530 0%, #44263F 22%, #8F4F5E 52%, #C87B75 74%, #4A2435 100%);
  color: #FFFFFF;
  padding: 13rem var(--content-pad) 12rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  user-select: none;
  transition: background-color var(--transition-theme);
}

/* Backdrop Layers */
.overlook-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.overlook-bg-image {
  position: absolute;
  inset: -6% 0;
  width: 100%;
  height: 112%;
  opacity: 0.72;
  will-change: transform;
}

.overlook-bg-image :deep(.asset-slot-container) {
  height: 100%;
  aspect-ratio: auto !important;
}

.overlook-bg-fallback {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 45%, rgba(234, 168, 153, 0.45) 0%, transparent 65%);
}

.overlook-vignette {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, #1D1530 0%, rgba(29, 21, 48, 0.25) 20%, rgba(24, 14, 28, 0.18) 60%, rgba(42, 18, 30, 0.88) 100%),
    radial-gradient(ellipse 70% 60% at 50% 50%, transparent 35%, rgba(16, 10, 24, 0.55) 100%);
}

.overlook-dust {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(2px 2px at 14% 72%, rgba(255, 224, 200, 0.45), transparent),
    radial-gradient(1.5px 1.5px at 32% 48%, rgba(192, 251, 80, 0.4), transparent),
    radial-gradient(2px 2px at 66% 62%, rgba(255, 255, 255, 0.35), transparent),
    radial-gradient(1.5px 1.5px at 84% 38%, rgba(140, 166, 255, 0.4), transparent),
    radial-gradient(2px 2px at 52% 82%, rgba(255, 213, 170, 0.38), transparent);
  animation: dust-drift 18s linear infinite alternate;
}

@keyframes dust-drift {
  from { transform: translateY(0); }
  to { transform: translateY(-2.4rem); }
}

.dossier-watermark-wrap {
  position: absolute;
  top: 26%;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  text-align: center;
}

.dossier-watermark {
  display: inline-block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(8rem, 19vw, 28rem);
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: rgba(255, 255, 255, 0.045);
  text-transform: uppercase;
  white-space: nowrap;
  will-change: transform;
}

/* Inner Container */
.overlook-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5.2rem;
}

.overlook-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.8rem;
  max-width: 72rem;
}

.overlook-header__meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.4rem;
  flex-wrap: wrap;
}

.dossier-state-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.45rem 1.1rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(12, 10, 22, 0.55);
  color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
}

.dossier-state-pill.is-unlocked {
  border-color: var(--color-accent-green);
  color: var(--color-accent-green);
}

.dossier-state-dot {
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: currentColor;
}

.dossier-state-pill:not(.is-unlocked) .dossier-state-dot {
  background: #FF9E80;
}

.overlook-title {
  line-height: 1.06;
  margin: 0;
  text-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
}

/* Overlook Stage */
.overlook-stage-canvas {
  position: relative;
  width: 100%;
  max-width: 96rem;
  height: 50rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.overlook-sightline {
  position: absolute;
  left: 4%;
  right: 4%;
  top: 50%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.22) 22%,
    rgba(192, 251, 80, 0.35) 50%,
    rgba(255, 255, 255, 0.22) 78%,
    transparent 100%
  );
  pointer-events: none;
  z-index: 0;
}

/* Chamfered Portrait Cards */
.dossier-portrait {
  position: absolute;
  margin: 0;
  will-change: transform;
  filter: drop-shadow(0 28px 56px rgba(0, 0, 0, 0.45));
}

.overlook-character-bg {
  left: 4%;
  bottom: 2rem;
  width: 24rem;
  z-index: 1;
}

.overlook-character-fg {
  right: 4%;
  bottom: 0;
  width: 27rem;
  z-index: 2;
}

.portrait-frame {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #1A152C;
  /* Matches portrait-border-svg viewBox="0 0 200 300" */
  clip-path: polygon(0% 0%, 100% 0%, 100% 91.33%, 88% 100%, 0% 100%);
}

.portrait-frame--courier {
  /* Matches portrait-border-svg viewBox="0 0 300 400" */
  clip-path: polygon(0% 0%, 100% 0%, 100% 92%, 90% 100%, 0% 100%);
}

.portrait-fallback {
  width: 100%;
  height: 100%;
}

.portrait-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 48%, rgba(12, 10, 22, 0.92) 100%);
  pointer-events: none;
}

.portrait-caption {
  position: absolute;
  left: 1.6rem;
  right: 2.8rem;
  bottom: 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.portrait-index {
  color: var(--color-accent-blue);
}

.portrait-index--lime {
  color: var(--color-accent-green);
}

.portrait-name {
  color: #FFFFFF;
  font-size: 1.05rem;
  font-weight: 600;
}

.portrait-border-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}

/* Click & Hold Reticle */
.reticle-anchor {
  position: relative;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.reticle-shockwave {
  position: absolute;
  width: 15.6rem;
  height: 15.6rem;
  border-radius: 50%;
  border: 2px solid var(--color-accent-green);
  pointer-events: none;
  animation: shockwave-expand 0.85s var(--ease-cinematic) forwards;
}

@keyframes shockwave-expand {
  from {
    transform: scale(1);
    opacity: 0.95;
  }
  to {
    transform: scale(2.4);
    opacity: 0;
  }
}

.click-hold-reticle {
  position: relative;
  width: 15.6rem;
  height: 15.6rem;
  background: rgba(14, 11, 24, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  color: #FFFFFF;
  cursor: pointer;
  touch-action: none;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 20px 52px rgba(0, 0, 0, 0.45);
  transition: transform 0.22s var(--ease-cinematic), border-color 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease;
}

.click-hold-reticle:hover {
  transform: scale(1.05);
  border-color: rgba(255, 255, 255, 0.55);
}

.click-hold-reticle.is-holding {
  transform: scale(0.95);
  border-color: var(--color-accent-green);
  box-shadow: 0 0 0 12px rgba(192, 251, 80, 0.12), 0 0 40px rgba(192, 251, 80, 0.28);
}

.click-hold-reticle.is-unlocked {
  background: rgba(18, 28, 16, 0.72);
  border-color: var(--color-accent-green);
  box-shadow: 0 0 36px rgba(192, 251, 80, 0.25);
}

.reticle-outer-svg {
  position: absolute;
  inset: -1.8rem;
  width: calc(100% + 3.6rem);
  height: calc(100% + 3.6rem);
  pointer-events: none;
}

.reticle-compass {
  transform-origin: 60px 60px;
  animation: compass-spin 26s linear infinite;
}

.click-hold-reticle.is-holding .reticle-compass {
  animation-duration: 3.5s;
}

@keyframes compass-spin {
  to { transform: rotate(360deg); }
}

.reticle-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.reticle-progress-arc {
  filter: drop-shadow(0 0 6px rgba(192, 251, 80, 0.65));
}

.reticle-percent {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--color-accent-green);
  font-variant-numeric: tabular-nums;
}

.reticle-prompt {
  font-size: 0.9rem;
  letter-spacing: 0.16em;
  color: #FFFFFF;
  text-align: center;
  padding: 0 1.2rem;
}

/* Plain-Click Alternative */
.dossier-show {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.2rem 2.6rem;
  color: #FFFFFF;
  background: rgba(14, 11, 24, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 9999px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
}

.dossier-show:hover {
  background-color: var(--color-accent-green);
  border-color: var(--color-accent-green);
  color: #000000;
  transform: translateY(-2px);
}

/* Decrypted Dossier Console */
.dossier-console {
  position: relative;
  width: 100%;
  max-width: 96rem;
  background: rgba(11, 10, 20, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top: 2px solid var(--color-accent-green);
  padding: clamp(2.4rem, 4vw, 4.4rem);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.5);
  clip-path: polygon(
    0 0,
    calc(100% - 3.6rem) 0,
    100% 3.6rem,
    100% 100%,
    0 100%
  );
}

.dossier-console__head {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  padding-bottom: 2.4rem;
  margin-bottom: 3.6rem;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.18);
}

@media (min-width: 768px) {
  .dossier-console__head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.dossier-console__title-group {
  display: flex;
  align-items: center;
  gap: 1.4rem;
  flex-wrap: wrap;
}

.dossier-console__label {
  color: #FFFFFF;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.dossier-console__clearance {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.35rem 1.0rem;
  border-radius: 9999px;
  background: rgba(192, 251, 80, 0.16);
  border: 1px solid rgba(192, 251, 80, 0.5);
  color: var(--color-accent-green);
}

.dossier-console__counts {
  color: rgba(255, 255, 255, 0.55);
}

/* Illuminated Vertical Timeline */
.dossier-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2.0rem;
  list-style: none;
  margin: 0;
  padding: 0 0 0 3.6rem;
}

.dossier-timeline::before {
  content: '';
  position: absolute;
  left: 0.85rem;
  top: 1.6rem;
  bottom: 1.6rem;
  width: 2px;
  background: linear-gradient(
    180deg,
    var(--color-accent-green) 0%,
    var(--color-accent-blue) 55%,
    rgba(255, 255, 255, 0.15) 100%
  );
}

.timeline-item {
  position: relative;
  animation: dossier-line-in 0.55s var(--ease-cinematic) both;
  animation-delay: var(--entry-delay, 0s);
}

.timeline-node {
  position: absolute;
  left: -3.6rem;
  top: 2.2rem;
  width: 1.8rem;
  height: 1.8rem;
  border-radius: 50%;
  background: #0F0D1D;
  border: 2px solid var(--color-accent-blue);
  transform: translateX(-0.02rem);
}

.timeline-item.is-active .timeline-node {
  border-color: var(--color-accent-green);
  background: var(--color-accent-green);
  box-shadow: 0 0 0 6px rgba(192, 251, 80, 0.18), 0 0 18px rgba(192, 251, 80, 0.5);
  animation: node-pulse 2s ease-in-out infinite;
}

@keyframes node-pulse {
  50% {
    box-shadow: 0 0 0 10px rgba(192, 251, 80, 0.04), 0 0 24px rgba(192, 251, 80, 0.7);
  }
}

.timeline-card {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  padding: 2.2rem 2.4rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 1.4rem;
  transition: border-color var(--transition-fast), background-color var(--transition-fast), transform var(--transition-fast);
}

.timeline-card:hover {
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(192, 251, 80, 0.45);
  transform: translateX(4px);
}

.timeline-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.2rem;
  flex-wrap: wrap;
}

.timeline-card__meta {
  display: flex;
  align-items: center;
  gap: 1.4rem;
  flex-wrap: wrap;
}

.timeline-card__id {
  color: rgba(255, 255, 255, 0.45);
}

.timeline-card__period {
  color: var(--color-accent-green);
  font-weight: 600;
}

.dossier-status {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.35rem 1.0rem;
  border-radius: 9999px;
  font-size: 0.95rem;
  border: 1px solid transparent;
}

.dossier-status__dot {
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: currentColor;
}

.dossier-status--active {
  color: #000000;
  background: var(--color-accent-green);
  font-weight: 700;
}

.dossier-status--active .dossier-status__dot {
  animation: status-pulse 1.4s ease-in-out infinite;
}

.dossier-status--completed {
  color: rgba(255, 255, 255, 0.78);
  border-color: rgba(140, 166, 255, 0.45);
  background: rgba(140, 166, 255, 0.08);
}

@keyframes status-pulse {
  50% { opacity: 0.3; }
}

.timeline-card__body {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  align-items: flex-start;
}

.timeline-card__role {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 2vw, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: #FFFFFF;
}

.timeline-card__org {
  color: var(--color-accent-blue);
  background: rgba(140, 166, 255, 0.1);
  border: 1px solid rgba(140, 166, 255, 0.25);
  padding: 0.3rem 0.9rem;
  border-radius: 0.6rem;
}

.timeline-card__note {
  margin: 0.6rem 0 0;
  font-size: 1.45rem;
  color: rgba(255, 255, 255, 0.76);
  line-height: 1.55;
}

/* Commendations Showcase */
.commendations-section {
  margin-top: 4.8rem;
}

.commendations-head {
  display: flex;
  align-items: center;
  gap: 2.0rem;
  margin-bottom: 2.4rem;
}

.commendations-title {
  margin: 0;
  color: #FFFFFF;
  white-space: nowrap;
}

.commendations-rule {
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.16);
}

.dossier-commendations {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.8rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

@media (min-width: 768px) {
  .dossier-commendations {
    grid-template-columns: repeat(3, 1fr);
  }
}

.commendation-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.0rem;
  padding: 2.2rem 2.2rem 2.6rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-top-width: 3px;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2.0rem), calc(100% - 2.0rem) 100%, 0 100%);
  animation: dossier-line-in 0.55s var(--ease-cinematic) both;
  animation-delay: var(--entry-delay, 0s);
  transition: transform var(--transition-fast), background-color var(--transition-fast);
}

.commendation-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.07);
}

.commendation-card--gold {
  border-top-color: #FFD54F;
  color: #FFD54F;
}

.commendation-card--blue {
  border-top-color: var(--color-accent-blue);
  color: var(--color-accent-blue);
}

.commendation-card--green {
  border-top-color: var(--color-accent-green);
  color: var(--color-accent-green);
}

.commendation-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.4rem;
}

.commendation-rank {
  color: currentColor;
  font-size: 1.15rem;
  font-weight: 700;
}

.commendation-emblem {
  width: 3.4rem;
  height: 3.4rem;
  color: currentColor;
}

.commendation-place {
  color: #FFFFFF;
  font-weight: 700;
  line-height: 1.3;
}

.commendation-event {
  color: currentColor;
  line-height: 1.4;
}

.commendation-note {
  margin: 0.4rem 0 0;
  font-size: 1.35rem;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.5;
}

@keyframes dossier-line-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}

.dossier-reveal-enter-active {
  transition: opacity 0.45s ease, transform 0.55s var(--ease-cinematic);
}

.dossier-reveal-enter-from {
  opacity: 0;
  transform: translateY(18px);
}

@media (prefers-reduced-motion: reduce) {
  .overlook-dust,
  .reticle-compass,
  .reticle-shockwave,
  .timeline-item,
  .commendation-card,
  .timeline-item.is-active .timeline-node,
  .dossier-status--active .dossier-status__dot {
    animation: none;
  }
}

@media (max-width: 768px) {
  .stage-overlook {
    min-height: 100vh;
    padding: 10rem 2.0rem 8rem;
  }
  .overlook-inner {
    gap: 3.6rem;
  }
  .overlook-stage-canvas {
    height: 36rem;
  }
  .overlook-character-bg {
    width: 14.5rem;
    left: 0;
    bottom: 3.6rem;
    opacity: 0.82;
  }
  .overlook-character-fg {
    width: 15.5rem;
    right: 0;
    bottom: 0.4rem;
  }
  .portrait-caption {
    left: 1.0rem;
    right: 1.4rem;
    bottom: 0.9rem;
  }
  .portrait-name {
    font-size: 0.85rem;
  }
  .click-hold-reticle {
    width: 13.0rem;
    height: 13.0rem;
  }
  .reticle-shockwave {
    width: 13.0rem;
    height: 13.0rem;
  }
  .reticle-percent {
    font-size: 1.3rem;
  }
  .reticle-prompt {
    font-size: 0.8rem;
  }
  .dossier-console {
    padding: 2.2rem 1.8rem;
  }
  .dossier-timeline {
    padding-left: 2.8rem;
  }
  .timeline-node {
    left: -2.8rem;
    width: 1.5rem;
    height: 1.5rem;
    top: 2.0rem;
  }
  .dossier-timeline::before {
    left: 0.65rem;
  }
  .timeline-card {
    padding: 1.8rem 1.6rem;
  }
}
</style>
