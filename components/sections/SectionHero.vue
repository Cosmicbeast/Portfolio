<script setup lang="ts">
// SectionHero: Chapter 01 Genesis stage. The intro timeline waits for the preloader to hand over.
import gsap from 'gsap'
import FolderTabCard from '~/components/cards/FolderTabCard.vue'
import { useParallax } from '~/composables/useParallax'
import { useStoryState } from '~/composables/useStoryState'
import storyData from '~/data/story.json'

const heroStageRef = ref<HTMLElement | null>(null)
const bgLayerRef = ref<HTMLElement | null>(null)
const centerpieceRef = ref<HTMLElement | null>(null)
const { initSectionParallax } = useParallax()
const { isEntered } = useStoryState()
let ctx: gsap.Context | null = null
let introTl: gsap.core.Timeline | null = null
let stopEnterWatch: (() => void) | null = null

onMounted(() => {
  if (!import.meta.client) return

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.out' }
    })
    introTl = tl

    // HUD frame tweens live with the frame itself: selectors here are scoped to the hero stage
    // Layer 5: Hero Atmosphere Background Layer
    if (bgLayerRef.value) {
      tl.fromTo(
        bgLayerRef.value,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' },
        0.2
      )
    }

    // Layer 6: Centerpiece Badge and Protagonist Folder-Tab Card
    tl.fromTo(
      '.stage-hero .card-badge',
      { opacity: 0, y: -14 },
      { opacity: 0.85, y: 0, duration: 0.6 },
      0.6
    )

    tl.fromTo(
      '.stage-hero .card-shape-wrapper',
      { opacity: 0, y: 70, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power3.out' },
      0.65
    )

    tl.fromTo(
      '.stage-hero .card-hero-image',
      { scale: 1.12 },
      { scale: 1.0, duration: 1.3, ease: 'power2.out' },
      0.65
    )

    // Layer 7: Headline split, far ridge rise, near ridge rise, scroll cue
    tl.fromTo(
      '.hero-headline__kicker, .hero-headline__tagline',
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, stagger: 0.12, duration: 0.7 },
      0.5
    )

    tl.fromTo(
      '.hero-headline__line',
      { yPercent: 110 },
      { yPercent: 0, stagger: 0.12, duration: 1.1, ease: 'power4.out' },
      0.35
    )

    tl.fromTo(
      '.hero-ridge--far',
      { yPercent: 18, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.4, ease: 'power2.out' },
      0.25
    )

    tl.fromTo(
      '.hero-ridge--near',
      { yPercent: 40 },
      { yPercent: 0, duration: 1.2, ease: 'power3.out' },
      0.5
    )

    tl.fromTo(
      '.hero-scroll-cue',
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      1.1
    )

    // Layered Parallax System driven by parallax-config.json
    initSectionParallax('chapter-genesis', heroStageRef.value)
  }, heroStageRef.value ?? undefined)

  // Play the intro once the visitor has entered through the preloader
  stopEnterWatch = watch(isEntered, (entered) => {
    if (entered) introTl?.play()
  }, { immediate: true })
})

onUnmounted(() => {
  stopEnterWatch?.()
  ctx?.revert()
})
</script>

<template>
  <section
    id="chapter-genesis"
    ref="heroStageRef"
    class="stage-hero"
    aria-label="Chapter 01: Genesis"
  >
    <!-- Atmospheric Painted Lavender Sky & Distant Mountain Horizon -->
    <div
      ref="bgLayerRef"
      class="hero-bg-layer"
      aria-hidden="true"
    >
      <div class="hero-bg-gradient" />
      <img
        src="/images/bg-lavender-sky.jpg"
        alt=""
        class="hero-bg-image"
        loading="eager"
      />
      <!-- Subtle Atmospheric Mist Overlay -->
      <div class="hero-bg-mist" />
    </div>

    <!-- Depth layer: far ridge silhouette -->
    <svg
      class="hero-ridge hero-ridge--far"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 320 L0 210 L90 170 L170 196 L260 120 L350 168 L430 140 L520 70 L610 150 L700 118 L790 160 L880 96 L980 150 L1060 126 L1150 180 L1240 110 L1330 160 L1440 130 L1440 320 Z"
        fill="#C9BFEA"
      />
    </svg>

    <!-- Headline layer: sits behind the card, splits around it -->
    <div class="hero-headline">
      <span class="hero-headline__kicker label-mono">{{ storyData.chapters.genesis.kicker }}</span>
      <h1 class="hero-headline__title">
        <span class="hero-headline__mask"><span class="hero-headline__line">{{ storyData.chapters.genesis.headlineTop }}</span></span>
        <span class="hero-headline__mask"><span class="hero-headline__line hero-headline__line--outline">{{ storyData.chapters.genesis.headlineBottom }}</span></span>
      </h1>
      <p class="hero-headline__tagline font-mono">{{ storyData.chapters.genesis.tagline }}</p>
    </div>

    <!-- Centered Hero Centerpiece Stage -->
    <div ref="centerpieceRef" class="stage-hero__centerpiece">
      <FolderTabCard
        :badge="storyData.chapters.genesis.badge"
        image="/images/hero-protagonist.jpg"
        :alt="storyData.chapters.genesis.alt"
        :interactive="true"
      />
    </div>

    <!-- Depth layer: near ridge (foreground rocks) overlapping the card base -->
    <svg
      class="hero-ridge hero-ridge--near"
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 200 L0 120 L120 90 L200 128 L300 70 L380 118 L470 104 L540 140 L900 140 L980 96 L1070 124 L1150 64 L1250 112 L1340 82 L1440 110 L1440 200 Z"
        fill="#2E2442"
      />
      <path d="M300 70 L380 118 L340 120 Z M1150 64 L1250 112 L1200 116 Z" fill="#C0FB50" opacity="0.35" />
    </svg>

    <div class="hero-scroll-cue label-mono" aria-hidden="true">
      <span class="hero-scroll-cue__line" />
      {{ storyData.chapters.genesis.scrollCue }}
    </div>
  </section>
</template>

<style scoped>
.stage-hero {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 64.0rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: calc(var(--menu-height) + 2rem) 2rem 4rem;
  background-color: var(--color-bg-lavender);
  overflow: hidden;
  user-select: none;
}

/* Background Atmosphere System */
.hero-bg-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.hero-bg-gradient {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 40%,
    rgba(234, 230, 248, 0.4) 0%,
    rgba(221, 216, 245, 0.85) 70%,
    rgba(206, 199, 238, 0.95) 100%
  );
  z-index: 1;
}

.hero-bg-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
  opacity: 0.55;
  filter: saturate(0.9) contrast(1.05);
}

.hero-bg-mist {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 28vh;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(234, 230, 248, 0.65) 60%,
    rgba(234, 230, 248, 0.95) 100%
  );
  z-index: 2;
}

/* Centerpiece Container */
.stage-hero__centerpiece {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

/* Depth ridges */
.hero-ridge {
  position: absolute;
  left: 0;
  width: 100%;
  pointer-events: none;
}

.hero-ridge--far {
  bottom: 14vh;
  height: 30vh;
  z-index: 2;
  opacity: 0.9;
}

.hero-ridge--near {
  bottom: -1px;
  height: 18vh;
  min-height: 10.0rem;
  z-index: 6;
}

/* Headline layer */
.hero-headline {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  padding-top: var(--menu-height);
  text-align: center;
  pointer-events: none;
}

.hero-headline__kicker {
  color: #2E2442;
}

.hero-headline__title {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  font-size: clamp(6.4rem, 15vw, 24.0rem);
  line-height: 0.82;
  letter-spacing: -0.06em;
  color: #2E2442;
}

.hero-headline__mask {
  display: block;
  overflow: hidden;
  padding: 0 0.04em;
}

.hero-headline__line {
  display: block;
}

.hero-headline__line--outline {
  color: transparent;
  -webkit-text-stroke: 2px #2E2442;
}

.hero-headline__tagline {
  margin: 0;
  max-width: 36.0rem;
  font-size: 1.2rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(46, 36, 66, 0.7);
}

/* Scroll cue */
.hero-scroll-cue {
  position: absolute;
  left: 50%;
  bottom: 2.4rem;
  z-index: 7;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.0rem;
  color: rgba(255, 255, 255, 0.85);
}

.hero-scroll-cue__line {
  width: 1px;
  height: 3.2rem;
  background: linear-gradient(to bottom, transparent, var(--color-accent-green));
  animation: cue-drop 1.8s var(--ease-cinematic) infinite;
  transform-origin: top;
}

@keyframes cue-drop {
  0% { transform: scaleY(0); }
  60% { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(1); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-scroll-cue__line {
    animation: none;
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .stage-hero {
    height: 100vh;
    padding-top: calc(var(--menu-height) + 1.6rem);
    padding-bottom: 3rem;
  }

  .hero-scroll-cue {
    display: none;
  }

  .hero-headline {
    justify-content: flex-start;
    padding-top: calc(var(--menu-height) + 2.4rem);
  }

  .hero-headline__title {
    font-size: clamp(5.2rem, 19vw, 9.6rem);
  }

  .hero-headline__tagline {
    display: none;
  }

  .hero-ridge--far {
    bottom: 10vh;
    height: 22vh;
  }
}
</style>
