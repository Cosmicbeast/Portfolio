<script setup lang="ts">
// Standalone visual reference workbench (no preloader, no HUD frame collision)
import RefDesignSystem from '~/components/reference/RefDesignSystem.vue'
import RefStoryboard from '~/components/reference/RefStoryboard.vue'
import RefAssetAudit from '~/components/reference/RefAssetAudit.vue'
import RefMotionLab from '~/components/reference/RefMotionLab.vue'
import RefExternalLinks from '~/components/reference/RefExternalLinks.vue'
import assetManifest from '~/data/asset-manifest.json'
import parallaxConfig from '~/data/parallax-config.json'
import referenceSpec from '~/reference-spec.json'

definePageMeta({
  layout: false
})

useHead({
  title: 'The Drift — Visual Reference Sheet',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: 'Design system, storyboard, asset audit, motion lab, and external references for improving The Drift portfolio.' }
  ]
})

const isDark = ref(true)
const searchQuery = ref('')
const activeSection = ref('ref-design-system')
const toastMessage = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null
let observer: IntersectionObserver | null = null

const toc = [
  { id: 'ref-design-system', label: '01 Design System' },
  { id: 'ref-storyboard', label: '02 Storyboard & Moves' },
  { id: 'ref-assets', label: '03 Asset Audit' },
  { id: 'ref-motion', label: '04 Motion Lab' },
  { id: 'ref-external', label: '05 External Links' }
]

const readyAssets = computed(() => assetManifest.assets.filter(a => a.status === 'available').length)
const totalAssets = computed(() => assetManifest.assets.length)
const parallaxCount = computed(() => parallaxConfig.parallax.sections.length)
const specAnimCount = computed(() => referenceSpec.animations.length)

const showToast = (msg: string) => {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}

const handleCopy = async (value: string, label: string) => {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText(value)
    showToast(`Copied ${label}`)
  } catch {
    showToast(`Copy failed — select manually`)
  }
}

const scrollToSection = (id: string) => {
  activeSection.value = id
  if (!import.meta.client) return
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  if (!import.meta.client) return
  observer = new IntersectionObserver(
    entries => {
      const visible = entries.find(e => e.isIntersecting)
      if (visible?.target.id) {
        activeSection.value = visible.target.id
      }
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
  )
  toc.forEach(item => {
    const el = document.getElementById(item.id)
    if (el) observer?.observe(el)
  })
})

onUnmounted(() => {
  observer?.disconnect()
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="ref-shell" :class="isDark ? 'ref-dark' : 'ref-light'">
    <!-- Top Utility Bar -->
    <header class="ref-topbar">
      <div class="ref-topbar__left">
        <NuxtLink to="/" class="back-link label-mono">
          ← PORTFOLIO
        </NuxtLink>
        <span class="top-divider" aria-hidden="true">/</span>
        <span class="brand-title label-mono">THE DRIFT // REFERENCE</span>
      </div>

      <div class="ref-topbar__right">
        <label class="search-wrap">
          <span class="sr-only">Filter references</span>
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            placeholder="Filter tokens, assets, moves..."
          />
        </label>
        <button
          type="button"
          class="theme-toggle label-mono"
          :aria-pressed="!isDark"
          @click="isDark = !isDark"
        >
          {{ isDark ? 'LIGHT' : 'DARK' }}
        </button>
      </div>
    </header>

    <div class="ref-layout">
      <!-- Sticky Sidebar TOC -->
      <aside class="ref-sidebar">
        <nav aria-label="Reference sections" class="ref-toc">
          <button
            v-for="item in toc"
            :key="item.id"
            type="button"
            class="toc-link"
            :class="{ 'is-active': activeSection === item.id }"
            @click="scrollToSection(item.id)"
          >
            {{ item.label }}
          </button>
        </nav>

        <div class="sidebar-note">
          <span class="label-mono note-kicker">UNLISTED ROUTE</span>
          <p>Source files stay in sync live: <code>reference-spec.json</code>, <code>asset-manifest.json</code>, and <code>parallax-config.json</code>.</p>
          <p class="note-video">
            <strong>refer.mp4</strong> lives in the repo root (kept out of <code>public/</code>). Use the timestamps in Section 02 to jump directly.
          </p>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="ref-main">
        <!-- Hero Overview -->
        <section class="ref-hero">
          <span class="label-mono hero-badge">• VISUAL UPGRADE WORKBENCH</span>
          <h1 class="hero-title">Everything to Elevate The Drift.</h1>
          <p class="hero-lede">
            One place for your design tokens, color rhythm, KPR-inspired choreography moves (M1–M8),
            missing artwork prompts, live component demos, and curated inspiration.
          </p>
          <div class="kpi-row">
            <div class="kpi-card">
              <span class="kpi-val">{{ readyAssets }} / {{ totalAssets }}</span>
              <span class="kpi-label">Assets Ready</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-val">8</span>
              <span class="kpi-label">Signature Moves (M1–M8)</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-val">{{ parallaxCount }}</span>
              <span class="kpi-label">Parallax Sections</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-val">{{ specAnimCount }}</span>
              <span class="kpi-label">Spec Animations</span>
            </div>
          </div>
        </section>

        <RefDesignSystem :search-query="searchQuery" @copy="handleCopy" />
        <RefStoryboard :search-query="searchQuery" />
        <RefAssetAudit :search-query="searchQuery" @copy="handleCopy" />
        <RefMotionLab :search-query="searchQuery" />
        <RefExternalLinks :search-query="searchQuery" />
      </main>
    </div>

    <!-- Copy Confirmation Toast -->
    <Transition name="toast">
      <div v-if="toastMessage" class="ref-toast" role="status" aria-live="polite">
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.ref-shell {
  min-height: 100vh;
  background-color: var(--ref-bg);
  color: var(--ref-text);
  font-family: var(--font-display);
  transition: background-color 0.25s ease, color 0.25s ease;
}

.ref-dark {
  --ref-bg: #09090d;
  --ref-surface: #12121a;
  --ref-surface-alt: #1a1a25;
  --ref-text: #f5f5f7;
  --ref-muted: rgba(245, 245, 247, 0.62);
  --ref-border: rgba(255, 255, 255, 0.12);
  --ref-accent-text: #c0fb50;
  --ref-accent-border: rgba(192, 251, 80, 0.55);
  --ref-blue-text: #8ca6ff;
  --theme-text: #f5f5f7;
  --theme-bg: #09090d;
}

.ref-light {
  --ref-bg: #f6f4fc;
  --ref-surface: #ffffff;
  --ref-surface-alt: #efecf8;
  --ref-text: #111118;
  --ref-muted: rgba(17, 17, 24, 0.62);
  --ref-border: rgba(17, 17, 24, 0.12);
  --ref-accent-text: #3f6212;
  --ref-accent-border: rgba(63, 98, 18, 0.45);
  --ref-blue-text: #3730a3;
  --theme-text: #111118;
  --theme-bg: #f6f4fc;
}

/* Topbar */
.ref-topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.4rem;
  padding: 1.2rem 2.4rem;
  background-color: var(--ref-bg);
  border-bottom: 1px solid var(--ref-border);
  backdrop-filter: blur(10px);
}

.ref-topbar__left {
  display: flex;
  align-items: center;
  gap: 1.0rem;
  min-width: 0;
}

.back-link {
  color: var(--ref-text);
  font-weight: 600;
  white-space: nowrap;
}

.back-link:hover {
  color: var(--ref-accent-text);
}

.top-divider {
  color: var(--ref-muted);
}

.brand-title {
  color: var(--ref-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ref-topbar__right {
  display: flex;
  align-items: center;
  gap: 1.0rem;
}

.search-input {
  width: min(28rem, 42vw);
  padding: 0.7rem 1.2rem;
  border-radius: 9999px;
  border: 1px solid var(--ref-border);
  background: var(--ref-surface);
  color: var(--ref-text);
  font-family: var(--font-mono);
  font-size: 1.15rem;
}

.search-input::placeholder {
  color: var(--ref-muted);
}

.theme-toggle {
  padding: 0.7rem 1.3rem;
  border-radius: 9999px;
  border: 1px solid var(--ref-border);
  background: var(--ref-surface);
  color: var(--ref-text);
  font-weight: 600;
}

.theme-toggle:hover {
  border-color: var(--ref-accent-border);
  color: var(--ref-accent-text);
}

/* Main Layout */
.ref-layout {
  display: grid;
  grid-template-columns: 26rem minmax(0, 1fr);
  gap: 3.6rem;
  max-width: 148rem;
  margin: 0 auto;
  padding: 3.2rem 2.4rem 8.0rem;
}

.ref-sidebar {
  position: sticky;
  top: 8.4rem;
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: 2.0rem;
}

.ref-toc {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.toc-link {
  text-align: left;
  padding: 0.9rem 1.2rem;
  border-radius: 0.8rem;
  font-family: var(--font-mono);
  font-size: 1.15rem;
  color: var(--ref-muted);
  border: 1px solid transparent;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.toc-link:hover {
  color: var(--ref-text);
  background: var(--ref-surface);
}

.toc-link.is-active {
  color: var(--ref-accent-text);
  background: var(--ref-surface);
  border-color: var(--ref-accent-border);
  font-weight: 600;
}

.sidebar-note {
  padding: 1.4rem;
  border-radius: 1.0rem;
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.note-kicker {
  color: var(--ref-blue-text);
  font-size: 1.0rem;
}

.sidebar-note p {
  font-size: 1.2rem;
  line-height: 1.5;
  color: var(--ref-muted);
}

.sidebar-note code {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  color: var(--ref-text);
}

.note-video {
  border-top: 1px solid var(--ref-border);
  padding-top: 0.8rem;
}

.ref-main {
  display: flex;
  flex-direction: column;
  gap: 6.4rem;
  min-width: 0;
}

.ref-hero {
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  padding: 3.2rem;
  border-radius: 1.6rem;
  border: 1px solid var(--ref-border);
  background:
    radial-gradient(circle at 88% 15%, rgba(192, 251, 80, 0.14), transparent 45%),
    radial-gradient(circle at 12% 90%, rgba(140, 166, 255, 0.14), transparent 50%),
    var(--ref-surface);
}

.hero-badge {
  color: var(--ref-accent-text);
}

.hero-title {
  font-size: clamp(3.2rem, 5.2vw, 5.6rem);
  line-height: 0.96;
  letter-spacing: -0.05em;
  text-transform: uppercase;
  color: var(--ref-text);
}

.hero-lede {
  max-width: 64ch;
  font-size: 1.65rem;
  line-height: 1.55;
  color: var(--ref-muted);
}

.kpi-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1.2rem;
  margin-top: 0.8rem;
}

.kpi-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1.4rem 1.6rem;
  border-radius: 1.0rem;
  background: var(--ref-bg);
  border: 1px solid var(--ref-border);
}

.kpi-val {
  font-family: var(--font-display);
  font-size: 2.6rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ref-text);
}

.kpi-label {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ref-muted);
}

/* Toast */
.ref-toast {
  position: fixed;
  bottom: 2.4rem;
  right: 2.4rem;
  z-index: 100;
  padding: 0.9rem 1.6rem;
  border-radius: 9999px;
  background: var(--color-accent-green);
  color: #000000;
  font-family: var(--font-mono);
  font-size: 1.15rem;
  font-weight: 700;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@media (max-width: 980px) {
  .ref-layout {
    grid-template-columns: 1fr;
    gap: 2.4rem;
    padding: 2.0rem 1.6rem 6.0rem;
  }

  .ref-sidebar {
    position: static;
  }

  .ref-toc {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 0.6rem;
  }

  .toc-link {
    white-space: nowrap;
  }

  .sidebar-note {
    display: none;
  }
}

@media (max-width: 640px) {
  .ref-topbar {
    padding: 1.0rem 1.4rem;
    flex-wrap: wrap;
  }

  .brand-title,
  .top-divider {
    display: none;
  }

  .ref-topbar__right {
    width: 100%;
  }

  .search-input {
    width: 100%;
    flex: 1;
  }

  .ref-hero {
    padding: 2.2rem 1.8rem;
  }
}
</style>
