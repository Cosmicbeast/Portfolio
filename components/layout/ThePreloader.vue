<script setup lang="ts">
// ThePreloader: full-screen boot screen. Tracks real load signals (fonts, window load),
// then asks the visitor to enter with sound (click anywhere) or muted (button / scroll / Esc).
import gsap from 'gsap'
import { useAudio } from '~/composables/useAudio'
import { useLenis } from '~/composables/useLenis'
import { useStoryState } from '~/composables/useStoryState'
import storyData from '~/data/story.json'

const copy = storyData.preloader

const rootRef = ref<HTMLElement | null>(null)
const enterBtnRef = ref<HTMLButtonElement | null>(null)
const progress = ref(0)
const isReady = ref(false)
const isVisible = ref(true)
const isLeaving = ref(false)

const { enableAudio } = useAudio()
const { lenis } = useLenis()
const { setEntered } = useStoryState()

const currentFile = computed(() => {
  const files = copy.files
  const i = Math.min(files.length - 1, Math.floor((progress.value / 100) * files.length))
  return files[i] ?? ''
})

const paddedProgress = computed(() => String(progress.value).padStart(3, '0'))

const counter = { value: 0 }
let progressTween: gsap.core.Tween | null = null
let safetyTimer: ReturnType<typeof setTimeout> | null = null
let finished = false

const MIN_BOOT_SECONDS = 1.6
const SAFETY_TIMEOUT_MS = 7000
// Also read by the inline script in nuxt.config.ts, which hides this screen before first paint
const SEEN_KEY = 'drift-entered'

// Storage can be blocked by the browser; the boot screen then simply plays every time
const hasEntered = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}
const rememberEntered = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Nothing to do: see hasEntered
  }
}

const tweenTo = (value: number, duration: number, onComplete?: () => void) => {
  progressTween?.kill()
  progressTween = gsap.to(counter, {
    value,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      progress.value = Math.round(counter.value)
    },
    onComplete
  })
}

const markReady = () => {
  isReady.value = true
  nextTick(() => enterBtnRef.value?.focus({ preventScroll: true }))
}

const finishLoading = () => {
  if (finished) return
  finished = true
  if (safetyTimer) clearTimeout(safetyTimer)
  tweenTo(100, 0.5, markReady)
}

const lockScroll = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (locked) lenis.value?.stop()
  else lenis.value?.start()
}

const enter = (withSound: boolean) => {
  if (!isReady.value || isLeaving.value) return
  isLeaving.value = true
  rememberEntered()
  if (withSound) enableAudio()
  removeIntentListeners()

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !rootRef.value) {
    lockScroll(false)
    setEntered(true)
    isVisible.value = false
    return
  }

  gsap.timeline({
    onComplete: () => {
      isVisible.value = false
    }
  })
    .to('.preloader__content', { opacity: 0, y: -24, duration: 0.4, ease: 'power2.in' })
    .add(() => {
      lockScroll(false)
      setEntered(true)
    })
    .to(rootRef.value, { yPercent: -100, duration: 1.0, ease: 'power4.inOut' }, '-=0.05')
}

// Scroll / swipe / Esc once loaded = enter muted
const onWheel = () => enter(false)
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') enter(false)
}
const removeIntentListeners = () => {
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchmove', onWheel)
  window.removeEventListener('keydown', onKey)
}

watch(isReady, (ready) => {
  if (!ready) return
  window.addEventListener('wheel', onWheel, { passive: true })
  window.addEventListener('touchmove', onWheel, { passive: true })
  window.addEventListener('keydown', onKey)
})

onMounted(() => {
  if (hasEntered()) {
    isLeaving.value = true
    isVisible.value = false
    setEntered(true)
    return
  }

  lockScroll(true)

  // Ease toward 85% while real assets load, never claiming 100% early
  tweenTo(85, MIN_BOOT_SECONDS * 1.5)

  const windowLoaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise<void>(resolve => window.addEventListener('load', () => resolve(), { once: true }))
  const fontsLoaded = document.fonts?.ready ?? Promise.resolve()
  const minDelay = new Promise<void>(resolve => setTimeout(resolve, MIN_BOOT_SECONDS * 1000))

  Promise.all([windowLoaded, fontsLoaded, minDelay]).then(finishLoading, finishLoading)
  safetyTimer = setTimeout(finishLoading, SAFETY_TIMEOUT_MS)
})

onUnmounted(() => {
  progressTween?.kill()
  if (safetyTimer) clearTimeout(safetyTimer)
  removeIntentListeners()
  if (!isLeaving.value) lockScroll(false)
})
</script>

<template>
  <div
    v-if="isVisible"
    ref="rootRef"
    class="the-preloader"
    :class="{ 'is-ready': isReady }"
    @click="enter(true)"
  >
    <div class="preloader__content">
      <!-- Top readout -->
      <div class="preloader__top flex justify-between">
        <div class="preloader__boot">
          <span class="telemetry-mono preloader__muted">{{ copy.boot }}</span>
          <span class="telemetry-mono preloader__file">&gt; {{ currentFile }}</span>
        </div>
        <span class="telemetry-mono preloader__muted">THE DRIFT // RELAY 07</span>
      </div>

      <!-- Center: percentage, then the sound prompt -->
      <div class="preloader__center">
        <div v-if="!isReady" class="preloader__count" aria-live="polite">
          <span class="label-mono preloader__muted">LOADING</span>
          <span class="preloader__percent">{{ paddedProgress }}<small>%</small></span>
        </div>

        <div v-else class="preloader__prompt">
          <button
            ref="enterBtnRef"
            type="button"
            class="preloader__ring"
            aria-label="Enter with sound"
            @click.stop="enter(true)"
          >
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="46" class="ring-outer" />
              <circle cx="50" cy="50" r="38" class="ring-inner" />
            </svg>
            <span class="preloader__bars" aria-hidden="true">
              <span /><span /><span /><span /><span />
            </span>
          </button>
          <span class="label-mono preloader__sound">{{ copy.soundPrompt }}</span>
          <span class="telemetry-mono preloader__muted">{{ copy.enterPrompt }}</span>
          <button type="button" class="telemetry-mono preloader__mute-btn" @click.stop="enter(false)">
            {{ copy.mutedLabel }}
          </button>
        </div>
      </div>

      <!-- Bottom progress bar -->
      <div class="preloader__bottom">
        <div class="preloader__track" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100" aria-label="Loading">
          <div class="preloader__fill" :style="{ transform: `scaleX(${progress / 100})` }" />
        </div>
        <div class="flex justify-between">
          <span class="telemetry-mono preloader__muted">{{ storyData.world.handle }} // {{ storyData.world.role }}</span>
          <span class="telemetry-mono preloader__muted">{{ paddedProgress }} / 100</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
:global(html.drift-entered .the-preloader) {
  display: none;
}

.the-preloader {
  position: fixed;
  inset: 0;
  z-index: var(--z-preloader);
  background-color: var(--color-bg-dark);
  color: #FFFFFF;
  will-change: transform;
}

.the-preloader.is-ready {
  cursor: pointer;
}

.preloader__content {
  position: absolute;
  inset: var(--menu-pad);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2.4rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--menu-radius);
}

.preloader__boot {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.preloader__muted {
  color: rgba(255, 255, 255, 0.45);
}

.preloader__file {
  color: var(--color-accent-green);
}

.preloader__center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.preloader__count {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
}

.preloader__percent {
  font-family: var(--font-display);
  font-size: clamp(8.0rem, 18vw, 22.0rem);
  font-weight: 700;
  line-height: 0.85;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
}

.preloader__percent small {
  font-size: 0.3em;
  color: var(--color-accent-green);
  margin-left: 0.4rem;
}

.preloader__prompt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.6rem;
  text-align: center;
  animation: prompt-in 0.6s var(--ease-cinematic) both;
}

.preloader__ring {
  position: relative;
  width: 12.0rem;
  height: 12.0rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  color: #FFFFFF;
  transition: transform var(--transition-fast);
}

.preloader__ring:hover {
  transform: scale(1.06);
}

.preloader__ring svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: ring-spin 8s linear infinite;
}

.ring-outer {
  fill: none;
  stroke: var(--color-accent-green);
  stroke-width: 1.5;
  stroke-dasharray: 6 4;
}

.ring-inner {
  fill: rgba(192, 251, 80, 0.08);
  stroke: rgba(255, 255, 255, 0.25);
  stroke-width: 1;
}

.preloader__bars {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 2.4rem;
}

.preloader__bars span {
  display: block;
  width: 3px;
  height: 100%;
  background-color: var(--color-accent-green);
  transform-origin: center;
  animation: bar-pulse 1s ease-in-out infinite alternate;
}

.preloader__bars span:nth-child(2) { animation-delay: 0.15s; }
.preloader__bars span:nth-child(3) { animation-delay: 0.3s; }
.preloader__bars span:nth-child(4) { animation-delay: 0.45s; }
.preloader__bars span:nth-child(5) { animation-delay: 0.6s; }

.preloader__sound {
  color: #FFFFFF;
  font-weight: 700;
}

.preloader__mute-btn {
  margin-top: 0.8rem;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: color var(--transition-fast);
}

.preloader__mute-btn:hover,
.preloader__mute-btn:focus-visible {
  color: var(--color-accent-green);
}

.preloader__bottom {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.preloader__track {
  width: 100%;
  height: 2px;
  background-color: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.preloader__fill {
  width: 100%;
  height: 100%;
  background-color: var(--color-accent-green);
  transform-origin: left center;
  will-change: transform;
}

@keyframes ring-spin {
  to { transform: rotate(360deg); }
}

@keyframes bar-pulse {
  from { transform: scaleY(0.25); }
  to { transform: scaleY(1); }
}

@keyframes prompt-in {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .preloader__ring svg,
  .preloader__bars span,
  .preloader__prompt {
    animation: none;
  }
}

@media (max-width: 768px) {
  .preloader__content {
    inset: 1.2rem;
    padding: 1.6rem;
  }
}
</style>
