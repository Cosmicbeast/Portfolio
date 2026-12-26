<script setup lang="ts">
// SectionArsenal: Chapter 05 tabbed arsenal. One discipline at a time, with its skills, under a giant ARSENAL wordmark
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AssetSlot from '~/components/ui/AssetSlot.vue'
import { useStoryState } from '~/composables/useStoryState'
import { useParallax } from '~/composables/useParallax'
import storyData from '~/data/story.json'

const sectionRef = ref<HTMLElement | null>(null)
const tabRefs = ref<HTMLButtonElement[]>([])
const disciplines = storyData.chapters.arsenal.cards
const activeIndex = ref(0)
const active = computed(() => disciplines[activeIndex.value])
const { setChapter, setTheme } = useStoryState()
const { initSectionParallax } = useParallax()
let ctx: gsap.Context | null = null

const pad = (n: number) => String(n).padStart(2, '0')

const selectTab = (i: number, focus = false) => {
  activeIndex.value = (i + disciplines.length) % disciplines.length
  if (focus) tabRefs.value[activeIndex.value]?.focus()
}

// WAI-ARIA tabs keyboard model: arrows move and select, Home/End jump
const onTabKeydown = (e: KeyboardEvent) => {
  const keys: Record<string, number> = {
    ArrowRight: activeIndex.value + 1,
    ArrowDown: activeIndex.value + 1,
    ArrowLeft: activeIndex.value - 1,
    ArrowUp: activeIndex.value - 1,
    Home: 0,
    End: disciplines.length - 1
  }
  if (!(e.key in keys)) return
  e.preventDefault()
  selectTab(keys[e.key], true)
}

onMounted(() => {
  if (!import.meta.client || !sectionRef.value) return

  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => {
        setChapter('arsenal')
        setTheme('light')
      },
      onEnterBack: () => {
        setChapter('arsenal')
        setTheme('light')
      }
    })

    // Cinematic scroll-triggered depth parallax driven by central config
    initSectionParallax('chapter-arsenal', sectionRef.value)
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    id="chapter-arsenal"
    ref="sectionRef"
    class="stage-arsenal"
    aria-label="Chapter 05: Arsenal"
  >
    <!-- Giant Edge-to-Edge Brutalist ARSENAL Watermark -->
    <div class="arsenal-wordmark-wrapper" aria-hidden="true">
      <span class="arsenal-wordmark">{{ storyData.chapters.arsenal.wordmark }}</span>
    </div>

    <div class="arsenal-inner">
      <!-- Top Prompt and Call to Action -->
      <div class="arsenal-header flex justify-between items-start">
        <p class="arsenal-prompt font-mono">
          {{ storyData.chapters.arsenal.prompt }}
        </p>

        <a href="#chapter-comms" class="label-mono arsenal-action-link">
          {{ storyData.chapters.arsenal.actionLink }}
        </a>
      </div>

      <div class="arsenal-console">
        <!-- Discipline Tabs -->
        <div
          class="arsenal-tablist"
          role="tablist"
          :aria-label="storyData.chapters.arsenal.tabsLabel"
          aria-orientation="vertical"
          @keydown="onTabKeydown"
        >
          <button
            v-for="(d, i) in disciplines"
            :id="`arsenal-tab-${d.id}`"
            :key="d.id"
            ref="tabRefs"
            type="button"
            role="tab"
            class="arsenal-tab"
            :class="{ 'is-active': i === activeIndex }"
            :aria-selected="i === activeIndex"
            :aria-controls="`arsenal-panel-${d.id}`"
            :tabindex="i === activeIndex ? 0 : -1"
            @click="selectTab(i)"
          >
            <span class="telemetry-mono arsenal-tab__index">{{ pad(i + 1) }}</span>
            <span class="arsenal-tab__title">{{ d.title }}</span>
            <span class="telemetry-mono arsenal-tab__sub">{{ d.sub }}</span>
          </button>
        </div>

        <!-- Active Discipline Panel -->
        <div class="arsenal-panel">
          <Transition name="arsenal-swap" mode="out-in">
            <div
              :id="`arsenal-panel-${active.id}`"
              :key="active.id"
              role="tabpanel"
              class="arsenal-panel__inner"
              :aria-labelledby="`arsenal-tab-${active.id}`"
              tabindex="0"
            >
              <div class="arsenal-panel__emblem">
                <AssetSlot
                  :asset-id="`asset_arsenal_${active.id}`"
                  :filename="`arsenal-${active.id}.jpg`"
                  aspect-ratio="4 / 5"
                  :alt="`${active.title} discipline emblem`"
                  loading="lazy"
                >
                  <svg v-if="active.id === 'frontend'" viewBox="0 0 320 400" fill="none" class="triptych-svg" aria-hidden="true">
                    <rect width="320" height="400" fill="#E8E2F5" />
                    <circle cx="160" cy="200" r="100" stroke="#8CA6FF" stroke-width="2" stroke-dasharray="6 4" />
                    <circle cx="160" cy="200" r="50" fill="#2E2442" />
                    <circle cx="160" cy="200" r="8" fill="#C0FB50" />
                  </svg>
                  <svg v-else-if="active.id === 'motion'" viewBox="0 0 320 400" fill="none" class="triptych-svg" aria-hidden="true">
                    <rect width="320" height="400" fill="#1C182B" />
                    <line x1="160" y1="0" x2="160" y2="400" stroke="#C0FB50" stroke-width="3" />
                    <circle cx="160" cy="170" r="70" fill="#8CA6FF" opacity="0.3" />
                    <circle cx="160" cy="170" r="30" stroke="#8CA6FF" stroke-width="2" />
                  </svg>
                  <svg v-else viewBox="0 0 320 400" fill="none" class="triptych-svg" aria-hidden="true">
                    <rect width="320" height="400" fill="#241E34" />
                    <ellipse cx="120" cy="200" rx="35" ry="18" fill="#FFFFFF" />
                    <circle cx="120" cy="200" r="14" fill="#8CA6FF" />
                    <circle cx="120" cy="200" r="6" fill="#C0FB50" />
                    <ellipse cx="200" cy="200" rx="35" ry="18" fill="#FFFFFF" />
                    <circle cx="200" cy="200" r="14" fill="#8CA6FF" />
                    <circle cx="200" cy="200" r="6" fill="#C0FB50" />
                  </svg>
                </AssetSlot>
              </div>

              <div class="arsenal-panel__body">
                <div class="arsenal-panel__meta flex justify-between items-center">
                  <span class="label-mono">{{ active.label }}</span>
                  <span class="telemetry-mono arsenal-panel__counter">{{ pad(activeIndex + 1) }} / {{ pad(disciplines.length) }}</span>
                </div>

                <h3 class="display-h2 arsenal-panel__title">{{ active.title }}</h3>
                <p class="arsenal-panel__desc">{{ active.description }}</p>

                <ul class="arsenal-skills" :aria-label="`${active.title} skills`">
                  <li v-for="skill in active.skills" :key="skill" class="arsenal-skill font-mono">
                    {{ skill }}
                  </li>
                </ul>

                <div class="arsenal-panel__foot flex justify-between items-center">
                  <span class="telemetry-mono arsenal-panel__tag">{{ active.tag }}</span>
                  <span class="label-mono arsenal-panel__engaged">
                    <span class="arsenal-panel__dot" aria-hidden="true" />
                    {{ storyData.chapters.arsenal.engagedLabel }}
                  </span>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage-arsenal {
  position: relative;
  min-height: 140vh;
  background-color: var(--color-bg-white);
  padding: 14rem clamp(2rem, 5vw, 6rem) 12rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  user-select: none;
  transition: background-color var(--transition-theme);
}

.arsenal-wordmark-wrapper {
  position: absolute;
  top: 55%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100vw;
  text-align: center;
  pointer-events: none;
  z-index: 0;
}

.arsenal-wordmark {
  font-family: var(--font-display);
  font-size: clamp(10.0rem, 21vw, 32.0rem);
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: rgba(0, 0, 0, 0.06);
  text-transform: uppercase;
  white-space: nowrap;
}

.arsenal-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 8rem;
}

.arsenal-header {
  width: 100%;
  gap: 4rem;
}

.arsenal-prompt {
  max-width: 44.0rem;
  font-size: 1.4rem;
  color: var(--theme-text-muted);
  line-height: 1.6;
}

.arsenal-action-link {
  color: var(--theme-text);
  font-weight: 700;
  border-bottom: 1.5px solid var(--theme-text);
  padding-bottom: 0.4rem;
  transition: opacity var(--transition-fast);
}

.arsenal-action-link:hover {
  opacity: 0.6;
}

/* Tabbed Console */
.arsenal-console {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.2rem;
  align-items: start;
}

@media (min-width: 992px) {
  .arsenal-console {
    grid-template-columns: minmax(28.0rem, 0.8fr) 2fr;
    gap: 4.8rem;
  }
}

.arsenal-tablist {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--theme-lines);
}

.arsenal-tab {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 1.6rem;
  row-gap: 0.4rem;
  align-items: baseline;
  width: 100%;
  padding: 2.0rem 1.6rem;
  border: none;
  border-bottom: 1px solid var(--theme-lines);
  background: transparent;
  color: var(--theme-text-muted);
  text-align: left;
  cursor: pointer;
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.arsenal-tab::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background-color: var(--color-accent-green);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform var(--transition-normal);
}

.arsenal-tab:hover {
  color: var(--theme-text);
}

.arsenal-tab.is-active {
  color: var(--theme-text);
  background-color: rgba(0, 0, 0, 0.03);
}

.arsenal-tab.is-active::before {
  transform: scaleY(1);
}

.arsenal-tab:focus-visible {
  outline: 2px solid var(--color-accent-blue);
  outline-offset: -2px;
}

.arsenal-tab__index {
  grid-row: 1 / span 2;
  color: inherit;
}

.arsenal-tab__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.4rem, 3vw, 3.6rem);
  line-height: 1;
  letter-spacing: -0.04em;
}

.arsenal-tab__sub {
  color: var(--theme-text-muted);
}

.arsenal-panel {
  background-color: var(--color-bg-white);
  border-radius: var(--menu-radius);
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(94, 75, 139, 0.14);
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.arsenal-panel__inner {
  display: grid;
  grid-template-columns: 1fr;
}

.arsenal-panel__inner:focus-visible {
  outline: 2px solid var(--color-accent-blue);
  outline-offset: -2px;
}

@media (min-width: 768px) {
  .arsenal-panel__inner {
    grid-template-columns: 0.85fr 1.15fr;
  }
}

.arsenal-panel__emblem {
  min-height: 28.0rem;
  overflow: hidden;
}

.triptych-svg {
  display: block;
  width: 100%;
  height: 100%;
}

.arsenal-panel__body {
  display: flex;
  flex-direction: column;
  gap: 2.0rem;
  padding: clamp(2.4rem, 3vw, 4.0rem);
}

.arsenal-panel__counter,
.arsenal-panel__tag {
  color: var(--theme-text-muted);
}

.arsenal-panel__title,
.arsenal-panel__desc {
  margin: 0;
}

.arsenal-panel__desc {
  max-width: 52.0rem;
}

.arsenal-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.arsenal-skill {
  padding: 0.8rem 1.4rem;
  border: 1px solid rgba(0, 0, 0, 0.14);
  border-radius: 9999px;
  font-size: 1.2rem;
  letter-spacing: 0.02em;
  color: #000000;
}

.arsenal-panel__foot {
  margin-top: auto;
  padding-top: 2.0rem;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  gap: 1.6rem;
  flex-wrap: wrap;
}

.arsenal-panel__engaged {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  color: #000000;
}

.arsenal-panel__dot {
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  background-color: var(--color-accent-green);
  box-shadow: 0 0 0 0 rgba(192, 251, 80, 0.7);
  animation: engaged-pulse 1.6s ease-out infinite;
}

@keyframes engaged-pulse {
  to { box-shadow: 0 0 0 0.8rem rgba(192, 251, 80, 0); }
}

/* Panel swap */
.arsenal-swap-enter-active,
.arsenal-swap-leave-active {
  transition: opacity 0.25s ease, transform 0.35s var(--ease-cinematic);
}

.arsenal-swap-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.arsenal-swap-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .arsenal-panel__dot {
    animation: none;
  }
  .arsenal-swap-enter-active,
  .arsenal-swap-leave-active {
    transition: none;
  }
}

@media (max-width: 768px) {
  .stage-arsenal {
    min-height: 100vh;
    padding-top: 10rem;
    padding-bottom: 6rem;
  }
  .arsenal-inner {
    gap: 4.8rem;
  }
  .arsenal-header {
    flex-direction: column;
    gap: 2.0rem;
  }
  .arsenal-wordmark {
    font-size: clamp(6.0rem, 20vw, 16.0rem);
  }
  .arsenal-tablist {
    flex-direction: row;
    overflow-x: auto;
  }
  .arsenal-tab {
    flex: 1 0 auto;
    padding: 1.4rem 1.2rem;
  }
  .arsenal-tab__sub {
    display: none;
  }
  .arsenal-panel__emblem {
    min-height: 18.0rem;
    max-height: 22.0rem;
  }
}
</style>
