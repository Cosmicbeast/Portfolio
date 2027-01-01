<script setup lang="ts">
// SectionMatrixWipe: Theatrical vertical capsule matrix wipe transition
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import storyData from '~/data/story.json'

// Two crossing marquee bands; each row is rendered twice so the CSS loop is seamless
const bands = storyData.bridge.marquee

const sectionRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!import.meta.client || !sectionRef.value) return

  ctx = gsap.context(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // Staggered vertical capsule curtain wipe scrub
    gsap.utils.toArray<HTMLElement>('.matrix-col-even').forEach((col) => {
      gsap.fromTo(
        col,
        { yPercent: 100 },
        {
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          },
          yPercent: -100,
          ease: 'power1.inOut'
        }
      )
    })

    gsap.utils.toArray<HTMLElement>('.matrix-col-odd').forEach((col) => {
      gsap.fromTo(
        col,
        { yPercent: -100 },
        {
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          },
          yPercent: 100,
          ease: 'power1.inOut'
        }
      )
    })
    // Bands drift against each other on scroll, on top of their CSS loop
    gsap.fromTo(
      '.marquee-band--a',
      { xPercent: 4 },
      {
        xPercent: -4,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.value, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      }
    )
    gsap.fromTo(
      '.marquee-band--b',
      { xPercent: -4 },
      {
        xPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.value, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      }
    )
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <div
    ref="sectionRef"
    class="section-matrix-wipe"
    aria-hidden="true"
  >
    <div class="matrix-grid">
      <div
        v-for="i in 8"
        :key="i"
        class="matrix-col"
        :class="[i % 2 === 0 ? 'matrix-col-even' : 'matrix-col-odd']"
      >
        <div class="matrix-capsule" />
      </div>
    </div>

    <!-- Marquee bands crossing the capsule curtain -->
    <div
      v-for="(words, b) in bands"
      :key="b"
      class="marquee-band"
      :class="b === 0 ? 'marquee-band--a' : 'marquee-band--b'"
    >
      <div class="marquee-track" :class="{ 'marquee-track--reverse': b === 1 }">
        <div v-for="copy in 2" :key="copy" class="marquee-group">
          <span v-for="(word, w) in words" :key="w" class="marquee-word">
            {{ word }}<span class="marquee-sep">✦</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.section-matrix-wipe {
  position: relative;
  width: 100%;
  height: 60vh;
  overflow: hidden;
  pointer-events: none;
  z-index: var(--z-overlays);
  background-color: var(--color-bg-lavender);
}

.matrix-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 1.6rem;
  width: 100%;
  height: 100%;
  padding: 0 2rem;
  align-items: center;
}

.matrix-col {
  display: flex;
  justify-content: center;
  height: 100%;
}

.matrix-capsule {
  width: clamp(3.2rem, 5vw, 6.4rem);
  height: clamp(20.0rem, 32vh, 38.0rem);
  background: linear-gradient(180deg, #DDD8F5 0%, #C4B8E6 100%);
  border-radius: 9999px;
  box-shadow: 0 12px 36px rgba(94, 75, 139, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.5);
}

/* Marquee bands */
.marquee-band {
  position: absolute;
  left: -5%;
  width: 110%;
  overflow: hidden;
  padding: 1.4rem 0;
  z-index: 2;
}

.marquee-band--a {
  top: 34%;
  transform: rotate(-3deg);
  background-color: #000000;
  color: #FFFFFF;
}

.marquee-band--b {
  top: 54%;
  transform: rotate(2deg);
  background-color: var(--color-accent-green);
  color: #000000;
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-loop 28s linear infinite;
}

.marquee-track--reverse {
  animation-direction: reverse;
  animation-duration: 34s;
}

.marquee-group {
  display: flex;
  flex-shrink: 0;
}

.marquee-word {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.4rem, 4vw, 5.6rem);
  line-height: 1;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  white-space: nowrap;
}

.marquee-sep {
  margin: 0 3.2rem;
  font-size: 0.5em;
  color: var(--color-accent-green);
}

.marquee-band--b .marquee-sep {
  color: #000000;
}

@keyframes marquee-loop {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
}

@media (max-width: 768px) {
  .marquee-band {
    padding: 1.0rem 0;
  }
  .marquee-sep {
    margin: 0 1.6rem;
  }
  .section-matrix-wipe {
    height: 45vh;
  }
  .matrix-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
