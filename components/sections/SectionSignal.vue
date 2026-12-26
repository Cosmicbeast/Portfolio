<script setup lang="ts">
// SectionSignal: Chapter 02 panoramic telemetry with the core philosophy statement
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStoryState } from '~/composables/useStoryState'
import { useParallax } from '~/composables/useParallax'
import storyData from '~/data/story.json'

const sectionRef = ref<HTMLElement | null>(null)
const headlineRef = ref<HTMLElement | null>(null)
const subheadlineRef = ref<HTMLElement | null>(null)
const droneRef = ref<HTMLElement | null>(null)
const stats = storyData.chapters.signal.stats
const formatStat = (value: number, decimals: number) => value.toFixed(decimals)
// SSR renders the final values; the client rewinds to zero and counts up on first view
const statValues = ref<string[]>(stats.map((s) => formatStat(s.value, s.decimals)))
const { setChapter, setTheme } = useStoryState()
const { initSectionParallax } = useParallax()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!import.meta.client || !sectionRef.value) return

  ctx = gsap.context(() => {
    // Theme and chapter switcher trigger
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 40%',
      end: 'bottom 40%',
      onEnter: () => {
        setChapter('genesis')
        setTheme('dark')
      },
      onEnterBack: () => {
        setChapter('genesis')
        setTheme('dark')
      },
      onLeave: () => {
        setTheme('light')
      },
      onLeaveBack: () => {
        setChapter('genesis')
        setTheme('light')
      }
    })

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // Layered Parallax System driven by parallax-config.json
    initSectionParallax('chapter-signal', sectionRef.value)

    if (subheadlineRef.value) {
      gsap.fromTo(
        subheadlineRef.value,
        { opacity: 0, y: 30 },
        {
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'center 60%',
            end: 'center 30%',
            scrub: 0.8
          },
          opacity: 0.85,
          y: 0,
          ease: 'power2.out'
        }
      )
    }

    // Stat blocks: count up once when the telemetry row enters view
    statValues.value = stats.map((s) => formatStat(0, s.decimals))
    stats.forEach((stat, i) => {
      const counter = { n: 0 }
      gsap.to(counter, {
        n: stat.value,
        duration: 1.8,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.telemetry-stats',
          start: 'top 85%',
          once: true
        },
        onUpdate: () => {
          statValues.value[i] = formatStat(counter.n, stat.decimals)
        }
      })
    })

    gsap.fromTo(
      '.telemetry-stat',
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.telemetry-stats',
          start: 'top 85%',
          once: true
        }
      }
    )

    // TERTIARY: Contour wireframe pulse / sweep
    gsap.to('.contour-path-1', {
      strokeDashoffset: 0,
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 50%',
        scrub: 0.5
      }
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    id="chapter-signal"
    ref="sectionRef"
    class="stage-telemetry"
    aria-label="Chapter 02: Signal"
  >
    <!-- Panoramic Mountain Sunset Painted Vista Background -->
    <div class="telemetry-bg-art" aria-hidden="true">
      <div class="sunset-haze-grad" />
      <!-- Animated High-Altitude Drone Aircraft Vector -->
      <div ref="droneRef" class="drone-aircraft">
        <svg viewBox="0 0 120 40" fill="none" class="drone-svg">
          <path d="M10 20 L50 20 L60 10 L70 20 L110 20" stroke="#C0FB50" stroke-width="1.5" />
          <circle cx="60" cy="10" r="3" fill="#C0FB50" />
          <line x1="0" y1="20" x2="120" y2="20" stroke="rgba(192, 251, 80, 0.2)" stroke-dasharray="4 4" />
        </svg>
      </div>
    </div>

    <div class="telemetry-inner">
      <!-- Top Readout: Chapter Index and Coordinates -->
      <div class="telemetry-top flex justify-between">
        <span class="label-mono telemetry-white">{{ storyData.chapters.signal.index }}</span>
        <div class="telemetry-coords telemetry-mono">
          <span>{{ storyData.chapters.signal.coordinates }}</span>
          <span class="telemetry-alt">{{ storyData.chapters.signal.altitude }}</span>
        </div>
      </div>

      <!-- Center Monumental Philosophical Statement -->
      <div class="telemetry-center">
        <h2 ref="headlineRef" class="display-h1 telemetry-headline">
          {{ storyData.chapters.signal.headline }}
        </h2>
        <p ref="subheadlineRef" class="telemetry-subheadline">
          {{ storyData.chapters.signal.subHeadline }}
        </p>
      </div>

      <!-- Stat Blocks: relay telemetry with count-up -->
      <div class="telemetry-stats-wrap">
        <span class="label-mono telemetry-white">{{ storyData.chapters.signal.statsLabel }}</span>
        <dl class="telemetry-stats">
          <div
            v-for="(stat, i) in stats"
            :key="stat.label"
            class="telemetry-stat"
          >
            <dt class="telemetry-mono telemetry-stat__label">{{ stat.label }}</dt>
            <dd class="telemetry-stat__value">
              <span class="telemetry-stat__number">{{ statValues[i] }}</span><span class="telemetry-stat__suffix">{{ stat.suffix }}</span>
            </dd>
          </div>
        </dl>
      </div>

      <!-- Bottom Status Bar and 3D Contour Wireframe Graph -->
      <div class="telemetry-bottom flex justify-between items-center">
        <div class="flex items-center gap-3">
          <span class="telemetry-symbol-dot">•</span>
          <span class="telemetry-mono telemetry-white">{{ storyData.chapters.signal.reticleLabel }}</span>
        </div>

        <!-- 3D Contour Wireframe Graph SVG -->
        <div class="contour-mesh" aria-hidden="true">
          <svg viewBox="0 0 240 80" fill="none" class="contour-svg">
            <path
              d="M0 60 Q60 20, 120 40 T240 30"
              stroke="#8CA6FF"
              stroke-width="1.4"
              class="contour-path-1"
            />
            <path
              d="M0 65 Q60 28, 120 48 T240 38"
              stroke="#8CA6FF"
              stroke-width="1.0"
              stroke-opacity="0.6"
            />
            <path
              d="M0 70 Q60 36, 120 56 T240 46"
              stroke="#8CA6FF"
              stroke-width="1.0"
              stroke-opacity="0.3"
            />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage-telemetry {
  position: relative;
  min-height: 140vh;
  background: linear-gradient(180deg, #BA7A69 0%, #A26258 50%, #764147 100%);
  color: #FFFFFF;
  padding: 14rem clamp(2rem, 5vw, 6rem) 8rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transition: background-color var(--transition-theme);
}

.telemetry-bg-art {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.sunset-haze-grad {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 70% 30%, rgba(255, 213, 79, 0.15) 0%, transparent 60%);
}

.drone-aircraft {
  position: absolute;
  top: 18%;
  left: 10%;
  width: 12.0rem;
  height: 4.0rem;
  opacity: 0.75;
}

.drone-svg {
  width: 100%;
  height: 100%;
}

.telemetry-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
  min-height: calc(140vh - 22rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8rem;
}

.telemetry-white {
  color: #FFFFFF !important;
}

.telemetry-coords {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.4rem;
  color: #FFFFFF;
}

.telemetry-alt {
  color: var(--color-accent-green);
  font-weight: 600;
}

.telemetry-center {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  max-width: 96.0rem;
}

.telemetry-headline {
  color: #FFFFFF;
  line-height: 0.94;
  margin: 0;
}

.telemetry-subheadline {
  color: rgba(255, 255, 255, 0.7);
  font-size: clamp(1.4rem, 1.8vw, 2.0rem);
  line-height: 1.5;
  letter-spacing: 0.02em;
  font-weight: 500;
  text-transform: uppercase;
  max-width: 68.0rem;
}

.telemetry-stats-wrap {
  display: flex;
  flex-direction: column;
  gap: 2.0rem;
}

.telemetry-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
}

.telemetry-stat {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 1.2rem;
  padding: 2.4rem 2.4rem 0 0;
}

.telemetry-stat + .telemetry-stat {
  padding-left: 2.4rem;
  border-left: 1px solid rgba(255, 255, 255, 0.3);
}

.telemetry-stat__label {
  color: rgba(255, 255, 255, 0.7);
}

.telemetry-stat__value {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(4.0rem, 6vw, 8.8rem);
  line-height: 0.9;
  letter-spacing: -0.05em;
  color: #FFFFFF;
  font-variant-numeric: tabular-nums;
}

.telemetry-stat__suffix {
  color: var(--color-accent-green);
}

.telemetry-symbol-dot {
  color: var(--color-accent-green);
  font-size: 1.4rem;
}

.contour-mesh {
  width: 22.0rem;
  height: 6.5rem;
}

.contour-svg {
  width: 100%;
  height: 100%;
}

@media (max-width: 768px) {
  .stage-telemetry {
    min-height: 100vh;
    padding-top: 10rem;
  }
  .telemetry-subheadline {
    font-size: 1.6rem;
  }
  .contour-mesh {
    display: none;
  }
  .telemetry-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  .telemetry-stat,
  .telemetry-stat + .telemetry-stat {
    padding: 2.0rem 1.6rem 2.0rem 0;
    border-left: none;
  }
  .telemetry-stat:nth-child(even) {
    padding-left: 1.6rem;
    border-left: 1px solid rgba(255, 255, 255, 0.3);
  }
  .telemetry-stat:nth-child(n + 3) {
    border-top: 1px solid rgba(255, 255, 255, 0.3);
  }
}
</style>
