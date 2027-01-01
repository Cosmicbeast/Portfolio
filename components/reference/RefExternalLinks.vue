<script setup lang="ts">
// RefExternalLinks: Curated external design, motion, WebGL, and tooling references
import externalRefs from '~/data/external-references.json'

const props = defineProps<{
  searchQuery: string
}>()

const activeCategory = ref<string>('all')
const query = computed(() => props.searchQuery.trim().toLowerCase())

const categories = externalRefs.categories

const filteredLinks = computed(() =>
  externalRefs.links.filter(link => {
    if (activeCategory.value !== 'all' && link.category !== activeCategory.value) return false
    if (!query.value) return true
    return (
      link.title.toLowerCase().includes(query.value) ||
      link.whyUseIt.toLowerCase().includes(query.value) ||
      link.borrow.toLowerCase().includes(query.value) ||
      link.category.toLowerCase().includes(query.value)
    )
  })
)

const categoryLabel = (id: string) =>
  categories.find(c => c.id === id)?.label || id
</script>

<template>
  <section id="ref-external" class="ref-section">
    <div class="ref-section-head">
      <span class="label-mono ref-kicker">• 05 // EXTERNAL INSPIRATION</span>
      <h2 class="ref-title">Curated Design, Motion & Tooling Links</h2>
      <p class="ref-desc">
        External benchmarks chosen specifically for <strong>The Drift</strong> — each notes what problem it solves and what mechanic to borrow.
      </p>
    </div>

    <div class="pill-group" role="tablist" aria-label="Filter external references by category">
      <button
        type="button"
        class="filter-pill"
        :class="{ 'is-active': activeCategory === 'all' }"
        @click="activeCategory = 'all'"
      >
        ALL ({{ externalRefs.links.length }})
      </button>
      <button
        v-for="cat in categories"
        :key="cat.id"
        type="button"
        class="filter-pill"
        :class="{ 'is-active': activeCategory === cat.id }"
        @click="activeCategory = cat.id"
      >
        {{ cat.label }}
      </button>
    </div>

    <div v-if="filteredLinks.length" class="links-grid">
      <a
        v-for="link in filteredLinks"
        :key="link.url"
        :href="link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="link-card"
      >
        <div class="link-head">
          <span class="link-cat">{{ categoryLabel(link.category) }}</span>
          <span class="link-arrow" aria-hidden="true">↗</span>
        </div>
        <h3 class="link-title">{{ link.title }}</h3>
        <p class="link-why">{{ link.whyUseIt }}</p>
        <div class="link-borrow">
          <span class="label-mono borrow-label">WHAT TO BORROW</span>
          <p>{{ link.borrow }}</p>
        </div>
      </a>
    </div>
    <p v-else class="empty-state">No external links match the current filter.</p>
  </section>
</template>

<style scoped>
.ref-section {
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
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
  max-width: 68ch;
  color: var(--ref-muted);
  font-size: 1.5rem;
}

.pill-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.filter-pill {
  padding: 0.65rem 1.3rem;
  border-radius: 9999px;
  border: 1px solid var(--ref-border);
  background: var(--ref-surface);
  color: var(--ref-muted);
  font-family: var(--font-mono);
  font-size: 1.0rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.filter-pill:hover {
  color: var(--ref-text);
  border-color: var(--ref-text);
}

.filter-pill.is-active {
  background: var(--ref-text);
  color: var(--ref-bg);
  border-color: var(--ref-text);
  font-weight: 700;
}

.links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(29rem, 1fr));
  gap: 1.5rem;
}

.link-card {
  display: flex;
  flex-direction: column;
  gap: 1.0rem;
  padding: 1.8rem;
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.link-card:hover {
  transform: translateY(-2px);
  border-color: var(--ref-accent-border);
}

.link-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.8rem;
}

.link-cat {
  font-family: var(--font-mono);
  font-size: 0.98rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ref-accent-text);
}

.link-arrow {
  font-size: 1.6rem;
  color: var(--ref-muted);
  transition: transform 0.2s ease, color 0.2s ease;
}

.link-card:hover .link-arrow {
  transform: translate(2px, -2px);
  color: var(--ref-text);
}

.link-title {
  font-size: 1.8rem;
  letter-spacing: -0.02em;
  text-transform: none;
  color: var(--ref-text);
}

.link-why {
  font-size: 1.35rem;
  color: var(--ref-muted);
  line-height: 1.5;
}

.link-borrow {
  margin-top: auto;
  padding: 1.0rem 1.2rem;
  border-radius: 0.8rem;
  background: var(--ref-surface-alt);
  border: 1px solid var(--ref-border);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.borrow-label {
  font-size: 0.95rem;
  color: var(--ref-blue-text);
}

.link-borrow p {
  font-size: 1.26rem;
  color: var(--ref-text);
  line-height: 1.45;
}

.empty-state {
  padding: 2.4rem;
  text-align: center;
  color: var(--ref-muted);
  border: 1px dashed var(--ref-border);
  border-radius: 1.2rem;
}
</style>
