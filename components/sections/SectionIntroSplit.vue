<script setup lang="ts">
// SectionIntroSplit: Origin story beside the card that arrives from the hero
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FolderTabCard from '~/components/cards/FolderTabCard.vue'
import { useStoryState } from '~/composables/useStoryState'
import { useParallax } from '~/composables/useParallax'
import storyData from '~/data/story.json'

const sectionRef = ref<HTMLElement | null>(null)
const storyColRef = ref<HTMLElement | null>(null)
const videoPillRef = ref<HTMLElement | null>(null)
const { setChapter, setTheme } = useStoryState()
const { initSectionParallax } = useParallax()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!import.meta.client || !sectionRef.value) return

  ctx = gsap.context(() => {
    // Chapter marker trigger
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => {
        setChapter('genesis')
        setTheme('light')
      },
      onEnterBack: () => {
        setChapter('genesis')
        setTheme('light')
      }
    })

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // PRIMARY: Staggered reveal of narrative column
    gsap.fromTo(
      '.intro-col--story > *',
      { opacity: 0, y: 36 },
      {
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out'
      }
    )

    // Layered Parallax System driven by parallax-config.json
    initSectionParallax('chapter-origin', sectionRef.value)
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    id="chapter-origin"
    ref="sectionRef"
    class="stage-intro"
    aria-label="Chapter 02: Narrative Split"
  >
    <div class="intro-grid">
      <!-- Left Column: Story Lore & Video Pill -->
      <div ref="storyColRef" class="intro-col intro-col--story">
        <span class="label-mono intro-index">{{ storyData.chapters.origin.index }}</span>
        <h2 class="display-h1 intro-headline">
          {{ storyData.chapters.origin.headline }}
        </h2>
        
        <!-- Surveillance Media Pill -->
        <div ref="videoPillRef" class="intro-media-pill">
          <div class="pill-scanlines" />
          <div class="pill-runner-figure" />
          <span class="pill-label telemetry-mono">{{ storyData.chapters.origin.videoLabel }}</span>
        </div>

        <p class="intro-copy">
          {{ storyData.chapters.origin.description }}
        </p>
      </div>

      <!-- Right Column: landing spot for the hero card -->
      <div id="origin-dock" class="intro-col intro-col--dock">
        <FolderTabCard
          :badge="storyData.chapters.genesis.badge"
          image="/images/hero-protagonist.jpg"
          :alt="storyData.chapters.genesis.alt"
          :interactive="true"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage-intro {
  position: relative;
  min-height: 100vh;
  background-color: var(--color-bg-white);
  padding: 14rem var(--content-pad);
  display: flex;
  align-items: center;
  transition: background-color var(--transition-theme);
}

.intro-grid {
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 6rem;
  align-items: center;
}

@media (min-width: 992px) {
  .intro-grid {
    grid-template-columns: 1.3fr 1fr;
    gap: 5rem;
  }
}

.intro-col--story {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
}

.intro-index {
  color: var(--theme-text);
  font-size: 1.1rem;
}

.intro-headline {
  margin: 0;
  max-width: 68.0rem;
  line-height: 0.94;
}

.intro-media-pill {
  position: relative;
  width: 16.0rem;
  height: 9.6rem;
  background-color: #2D263B;
  border-radius: var(--menu-radius);
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: flex-end;
  padding: 0.8rem 1.2rem;
}

.pill-scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.06) 0px,
    rgba(255, 255, 255, 0.06) 1px,
    transparent 1px,
    transparent 4px
  );
}

.pill-runner-figure {
  position: absolute;
  bottom: 1.6rem;
  left: 50%;
  transform: translateX(-50%);
  width: 2rem;
  height: 3.5rem;
  background-color: #EAE6F8;
  clip-path: polygon(40% 0, 60% 0, 80% 40%, 60% 100%, 30% 100%, 20% 50%);
  filter: drop-shadow(0 0 6px rgba(192, 251, 80, 0.7));
  animation: runner-bob 1.4s ease-in-out infinite alternate;
}

@keyframes runner-bob {
  0% { transform: translateX(-50%) translateY(0); }
  100% { transform: translateX(-50%) translateY(-4px); }
}

.pill-label {
  position: relative;
  z-index: 2;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
}

.intro-copy {
  max-width: 48rem;
  color: rgba(0, 0, 0, 0.7);
  line-height: 1.6;
}

.intro-col--dock {
  justify-self: center;
  width: min(38.0rem, 48vh);
}

/* Stacked layout: the card lands first, so it never crosses the text */
@media (max-width: 991px) {
  .intro-col--dock {
    order: -1;
    width: min(58vw, 32vh);
  }
}
</style>
