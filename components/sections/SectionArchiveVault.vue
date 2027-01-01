<script setup lang="ts">
// SectionArchiveVault: Chapter 04A night-violet Relay Vault stage with chamfered portal mask and HUD overlays
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AssetSlot from '~/components/ui/AssetSlot.vue'
import { useStoryState } from '~/composables/useStoryState'
import { useParallax } from '~/composables/useParallax'
import storyData from '~/data/story.json'

const archive = storyData.chapters.archive
const sectionRef = ref<HTMLElement | null>(null)
const { setChapter, setTheme } = useStoryState()
const { initSectionParallax } = useParallax()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!import.meta.client || !sectionRef.value) return

  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => {
        setChapter('archive')
        setTheme('dark')
      },
      onEnterBack: () => {
        setChapter('archive')
        setTheme('dark')
      },
      onLeaveBack: () => {
        setChapter('missions')
        setTheme('light')
      }
    })

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    gsap.fromTo(
      '.vault-meta-cell',
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.vault-header',
          start: 'top 80%',
          once: true
        }
      }
    )

    // Layered parallax driven by parallax-config.json
    initSectionParallax('chapter-archive', sectionRef.value)
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    id="chapter-archive"
    ref="sectionRef"
    class="stage-vault"
    aria-label="Chapter 04A: The Relay Vault"
  >
    <!-- Atmospheric Background Layers -->
    <div class="vault-atmosphere" aria-hidden="true">
      <div class="vault-grid" />
      <div class="vault-glow vault-glow--blue" />
      <div class="vault-glow vault-glow--lime" />
      <div class="vault-watermark-wrap">
        <span class="vault-watermark">{{ archive.vaultWatermark }}</span>
      </div>
    </div>

    <div class="vault-container">
      <!-- Editorial Header + Telemetry Strip -->
      <div class="vault-header">
        <div class="vault-heading">
          <div class="vault-badge-row">
            <span class="vault-live-dot" aria-hidden="true" />
            <span class="label-mono vault-kicker">{{ archive.vaultBadge }}</span>
          </div>
          <h2 class="display-h1 vault-title">{{ archive.vaultTitle }}</h2>
        </div>

        <dl class="vault-telemetry" aria-label="Archive Vault Telemetry">
          <div
            v-for="item in archive.vaultMeta"
            :key="item.label"
            class="vault-meta-cell"
          >
            <dt class="telemetry-mono vault-meta-label">{{ item.label }}</dt>
            <dd
              class="telemetry-mono vault-meta-value"
              :class="{ 'is-accent': item.label === 'ACCESS' }"
            >
              {{ item.value }}
            </dd>
          </div>
        </dl>
      </div>

      <!-- Chamfered Folder-Tab Masked Window -->
      <div class="vault-frame">
        <div class="vault-mask-window">
          <div class="vault-media-inner">
            <AssetSlot
              asset-id="asset_citadel_ring_metropolis"
              filename="relay-vault.jpg"
              aspect-ratio="16 / 9"
              alt="The Relay Vault: a colossal floating ring citadel with a lime energy beam suspended above night clouds"
              loading="lazy"
            >
              <!-- Detailed Architectural SVG Fallback -->
              <svg viewBox="0 0 1200 675" fill="none" class="vault-svg" aria-label="The Relay Vault">
                <defs>
                  <linearGradient id="vaultSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#131126" />
                    <stop offset="55%" stop-color="#221C3B" />
                    <stop offset="100%" stop-color="#3E2B54" />
                  </linearGradient>
                  <radialGradient id="ringCore" cx="50%" cy="44%" r="36%">
                    <stop offset="0%" stop-color="#C0FB50" stop-opacity="0.7" />
                    <stop offset="35%" stop-color="#8CA6FF" stop-opacity="0.35" />
                    <stop offset="100%" stop-color="#8CA6FF" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <rect x="0" y="0" width="1200" height="675" fill="url(#vaultSky)" />
                <circle cx="600" cy="295" r="245" stroke="#8CA6FF" stroke-width="6" stroke-dasharray="18 10" opacity="0.5" />
                <circle cx="600" cy="295" r="210" stroke="#FFFFFF" stroke-width="1.5" opacity="0.6" />
                <circle cx="600" cy="295" r="165" fill="url(#ringCore)" />
                <rect x="594" y="0" width="12" height="675" fill="#C0FB50" opacity="0.8" />
                <line x1="600" y1="0" x2="600" y2="675" stroke="#FFFFFF" stroke-width="2" />
                <path d="M405 675 L430 330 L470 330 L495 675 Z" fill="#0F0D1D" />
                <path d="M705 675 L730 310 L770 310 L795 675 Z" fill="#0B0917" />
                <path d="M160 675 L220 460 L300 460 L350 675 Z" fill="#17122B" />
                <path d="M850 675 L900 430 L980 430 L1040 675 Z" fill="#141026" />
                <path d="M0 600 Q300 540 600 590 T1200 570 L1200 675 L0 675 Z" fill="#1D1530" opacity="0.85" />
              </svg>
            </AssetSlot>
          </div>

          <!-- Atmospheric Clearing Tint + Scanlines + Sweep -->
          <div class="vault-tint" aria-hidden="true" />
          <div class="vault-scanlines" aria-hidden="true" />
          <div class="vault-scan-beam" aria-hidden="true" />

          <!-- Subtle Rotating Orbital HUD Ring -->
          <svg
            viewBox="0 0 400 400"
            fill="none"
            class="vault-hud-ring"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="188" stroke="rgba(140, 166, 255, 0.32)" stroke-width="0.8" stroke-dasharray="10 8" />
            <circle cx="200" cy="200" r="160" stroke="rgba(255, 255, 255, 0.16)" stroke-width="0.6" />
            <path d="M200 4 V28 M200 372 V396 M4 200 H28 M372 200 H396" stroke="#C0FB50" stroke-width="1.4" opacity="0.7" />
          </svg>

          <!-- Registration Brackets -->
          <span class="vault-bracket vault-bracket--tl" aria-hidden="true" />
          <span class="vault-bracket vault-bracket--tr" aria-hidden="true" />

          <!-- Bottom Telemetry Bar inside Mask -->
          <div class="vault-window-foot">
            <span class="vault-caption telemetry-mono">{{ archive.vaultCaption }}</span>
            <span class="vault-coords telemetry-mono">{{ archive.vaultCoords }}</span>
            <a href="#chapter-archive-dossier" class="vault-cue telemetry-mono">
              {{ archive.vaultScrollCue }} <span aria-hidden="true">↓</span>
            </a>
          </div>

          <!-- Crisp Chamfered Border Stroke Matching Percentage Clip-Path -->
          <svg
            class="vault-border-svg"
            viewBox="0 0 1000 562.5"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="1,1 999,1 999,522.5 960,561.5 40,561.5 1,522.5"
              stroke="rgba(140, 166, 255, 0.45)"
              stroke-width="1.4"
              vector-effect="non-scaling-stroke"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage-vault {
  position: relative;
  min-height: 110vh;
  background: linear-gradient(180deg, #131126 0%, #0E1228 55%, #1D1530 100%);
  color: #FFFFFF;
  padding: 13rem var(--content-pad) 10rem;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: background-color var(--transition-theme);
}

/* Subtle top seam echoing Missions lavender glow */
.stage-vault::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(140, 166, 255, 0.4) 50%, transparent 100%);
  pointer-events: none;
}

.vault-atmosphere {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.vault-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 6.4rem 6.4rem;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, #000 35%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, #000 35%, transparent 100%);
}

.vault-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.28;
}

.vault-glow--blue {
  top: 10%;
  left: 14%;
  width: 48rem;
  height: 48rem;
  background: var(--color-accent-blue);
}

.vault-glow--lime {
  bottom: 8%;
  right: 12%;
  width: 36rem;
  height: 36rem;
  background: var(--color-accent-green);
  opacity: 0.16;
}

.vault-watermark-wrap {
  position: absolute;
  top: 14%;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  text-align: center;
}

.vault-watermark {
  display: inline-block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(8rem, 19vw, 28rem);
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: rgba(255, 255, 255, 0.035);
  text-transform: uppercase;
  white-space: nowrap;
  will-change: transform;
}

.vault-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 4.0rem;
}

/* Header */
.vault-header {
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
}

@media (min-width: 992px) {
  .vault-header {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 4.8rem;
  }
}

.vault-heading {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.vault-badge-row {
  display: inline-flex;
  align-items: center;
  gap: 1.0rem;
}

.vault-live-dot {
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
  background: var(--color-accent-green);
  box-shadow: 0 0 12px var(--color-accent-green);
}

.vault-kicker {
  color: var(--color-accent-green);
}

.vault-title {
  margin: 0;
  color: #FFFFFF;
}

.vault-telemetry {
  display: grid;
  grid-template-columns: repeat(2, minmax(12rem, 1fr));
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 1.2rem;
  background: rgba(12, 11, 24, 0.55);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  overflow: hidden;
  margin: 0;
}

@media (min-width: 768px) {
  .vault-telemetry {
    grid-template-columns: repeat(4, minmax(12rem, 1fr));
  }
}

.vault-meta-cell {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1.4rem 1.8rem;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

@media (min-width: 768px) {
  .vault-meta-cell {
    border-bottom: none;
  }
  .vault-meta-cell:last-child {
    border-right: none;
  }
}

.vault-meta-label {
  color: rgba(255, 255, 255, 0.45);
}

.vault-meta-value {
  margin: 0;
  color: #FFFFFF;
  font-weight: 600;
  white-space: nowrap;
}

.vault-meta-value.is-accent {
  color: var(--color-accent-green);
}

/* Vault Mask Window */
.vault-frame {
  position: relative;
  width: 100%;
  filter: drop-shadow(0 32px 72px rgba(0, 0, 0, 0.55));
}

.vault-mask-window {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 70rem;
  overflow: hidden;
  background: #0F0D1D;
  will-change: transform;
  /* Exact percentage polygon matching vault-border-svg viewBox="0 0 1000 562.5" */
  clip-path: polygon(
    0% 0%,
    100% 0%,
    100% 92.89%,
    96% 100%,
    4% 100%,
    0% 92.89%
  );
}

.vault-media-inner {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  will-change: transform;
}

.vault-svg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.vault-tint {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(19, 17, 38, 0.35) 0%, rgba(140, 166, 255, 0.14) 50%, rgba(19, 17, 38, 0.65) 100%);
  pointer-events: none;
  z-index: 2;
}

.vault-scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.025) 0px,
    rgba(255, 255, 255, 0.025) 1px,
    transparent 1px,
    transparent 4px
  );
  pointer-events: none;
  z-index: 3;
}

.vault-scan-beam {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 18%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(192, 251, 80, 0.08) 85%,
    rgba(192, 251, 80, 0.28) 100%
  );
  animation: vault-scan 7s linear infinite;
  pointer-events: none;
  z-index: 3;
}

@keyframes vault-scan {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(620%); }
}

.vault-hud-ring {
  position: absolute;
  top: 46%;
  left: 50%;
  width: min(56%, 44rem);
  height: auto;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 4;
  will-change: transform;
}

.vault-bracket {
  position: absolute;
  width: 2.2rem;
  height: 2.2rem;
  pointer-events: none;
  z-index: 5;
}

.vault-bracket--tl {
  top: 2.0rem;
  left: 2.0rem;
  border-top: 1.5px solid var(--color-accent-green);
  border-left: 1.5px solid var(--color-accent-green);
}

.vault-bracket--tr {
  top: 2.0rem;
  right: 2.0rem;
  border-top: 1.5px solid var(--color-accent-green);
  border-right: 1.5px solid var(--color-accent-green);
}

.vault-window-foot {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  padding: 2.4rem 4.8rem 2.2rem;
  background: linear-gradient(to top, rgba(11, 10, 22, 0.88) 0%, rgba(11, 10, 22, 0.35) 65%, transparent 100%);
  flex-wrap: wrap;
}

.vault-caption {
  color: #FFFFFF;
  background: rgba(19, 17, 38, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.6rem 1.4rem;
  border-radius: 9999px;
  backdrop-filter: blur(8px);
}

.vault-coords {
  color: rgba(255, 255, 255, 0.65);
}

.vault-cue {
  color: var(--color-accent-green);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}

.vault-cue:hover {
  opacity: 0.8;
  transform: translateY(2px);
}

.vault-border-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 6;
}

@media (prefers-reduced-motion: reduce) {
  .vault-scan-beam {
    animation: none;
    opacity: 0;
  }
}

@media (max-width: 768px) {
  .stage-vault {
    min-height: auto;
    padding: 10rem 2.0rem 7rem;
  }
  .vault-container {
    gap: 2.8rem;
  }
  .vault-watermark-wrap {
    top: 8%;
  }
  .vault-meta-cell {
    padding: 1.2rem 1.4rem;
  }
  .vault-meta-cell:nth-child(2n) {
    border-right: none;
  }
  .vault-meta-cell:nth-child(n + 3) {
    border-bottom: none;
  }
  .vault-window-foot {
    padding: 1.6rem 2.4rem 1.4rem;
  }
  .vault-coords {
    display: none;
  }
  .vault-bracket {
    width: 1.4rem;
    height: 1.4rem;
  }
  .vault-bracket--tl {
    top: 1.2rem;
    left: 1.2rem;
  }
  .vault-bracket--tr {
    top: 1.2rem;
    right: 1.2rem;
  }
}
</style>
