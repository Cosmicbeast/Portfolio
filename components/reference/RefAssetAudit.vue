<script setup lang="ts">
// RefAssetAudit: Live artwork audit from asset-manifest.json with copyable art prompts
import assetManifest from '~/data/asset-manifest.json'
import referenceSpec from '~/reference-spec.json'

const props = defineProps<{
  searchQuery: string
}>()

const emit = defineEmits<{
  copy: [value: string, label: string]
}>()

type StatusFilter = 'all' | 'available' | 'missing'
const statusFilter = ref<StatusFilter>('all')

const query = computed(() => props.searchQuery.trim().toLowerCase())

const allAssets = assetManifest.assets
const availableCount = computed(() => allAssets.filter(a => a.status === 'available').length)
const missingCount = computed(() => allAssets.filter(a => a.status !== 'available').length)

const manifestIds = new Set(allAssets.map(a => a.assetId))
const specOnlyAssets = computed(() =>
  referenceSpec.assets.filter(a => !manifestIds.has(a.id))
)

const filteredAssets = computed(() =>
  allAssets.filter(asset => {
    const isAvailable = asset.status === 'available'
    if (statusFilter.value === 'available' && !isAvailable) return false
    if (statusFilter.value === 'missing' && isAvailable) return false
    if (!query.value) return true
    return (
      asset.assetId.toLowerCase().includes(query.value) ||
      asset.filename.toLowerCase().includes(query.value) ||
      asset.section.toLowerCase().includes(query.value) ||
      asset.requiredArtworkDescription.toLowerCase().includes(query.value)
    )
  })
)

const toCssAspect = (raw: string): string => {
  const match = raw.match(/(\d+)\s*:\s*(\d+)/)
  if (match) return `${match[1]} / ${match[2]}`
  return '16 / 9'
}
</script>

<template>
  <section id="ref-assets" class="ref-section">
    <div class="ref-section-head">
      <span class="label-mono ref-kicker">• 03 // ARTWORK & ASSET AUDIT</span>
      <h2 class="ref-title">Asset Slots & Copyable Art Prompts</h2>
      <p class="ref-desc">
        Computed live from <code>data/asset-manifest.json</code>:
        <strong>{{ availableCount }} available</strong> and <strong>{{ missingCount }} missing</strong>
        out of {{ allAssets.length }} entries (note: manifest's static <code>summary</code> field is stale and says 15 total).
        Click <strong>Copy Prompt</strong> on any slot to reuse its exact artwork brief.
      </p>
    </div>

    <!-- Filter Controls -->
    <div class="filter-bar">
      <div class="pill-group" role="tablist" aria-label="Filter assets by status">
        <button
          type="button"
          class="filter-pill"
          :class="{ 'is-active': statusFilter === 'all' }"
          @click="statusFilter = 'all'"
        >
          ALL ({{ allAssets.length }})
        </button>
        <button
          type="button"
          class="filter-pill"
          :class="{ 'is-active': statusFilter === 'available' }"
          @click="statusFilter = 'available'"
        >
          AVAILABLE ({{ availableCount }})
        </button>
        <button
          type="button"
          class="filter-pill"
          :class="{ 'is-active': statusFilter === 'missing' }"
          @click="statusFilter = 'missing'"
        >
          MISSING ({{ missingCount }})
        </button>
      </div>
    </div>

    <!-- Asset Cards Grid -->
    <div v-if="filteredAssets.length" class="asset-grid">
      <article
        v-for="asset in filteredAssets"
        :key="asset.assetId"
        class="asset-card"
        :class="asset.status === 'available' ? 'is-live' : 'is-missing'"
      >
        <div
          class="asset-preview"
          :style="{ aspectRatio: toCssAspect(asset.aspectRatio) }"
        >
          <img
            v-if="asset.status === 'available'"
            :src="`/images/${asset.filename}`"
            :alt="asset.requiredArtworkDescription"
            class="asset-img"
            loading="lazy"
          />
          <div v-else class="asset-placeholder">
            <span class="ph-dims">{{ asset.dimensions }}</span>
            <span class="ph-ratio">{{ asset.aspectRatio }}</span>
            <span class="ph-type">{{ asset.type }}</span>
          </div>
          <span class="status-badge" :class="asset.status === 'available' ? 'is-ok' : 'is-miss'">
            {{ asset.status === 'available' ? 'LIVE' : 'MISSING' }}
          </span>
        </div>

        <div class="asset-body">
          <div class="asset-top">
            <span class="asset-section">{{ asset.section }}</span>
            <span class="asset-priority">{{ asset.loadingPriority }}</span>
          </div>
          <h3 class="asset-id">{{ asset.assetId }}</h3>
          <code class="asset-file">/images/{{ asset.filename }}</code>
          <p class="asset-prompt">{{ asset.requiredArtworkDescription }}</p>
          <dl class="asset-meta">
            <div>
              <dt>Crop</dt>
              <dd>{{ asset.intendedCrop }}</dd>
            </div>
            <div>
              <dt>Desktop</dt>
              <dd>{{ asset.desktopPosition }}</dd>
            </div>
            <div>
              <dt>Mobile</dt>
              <dd>{{ asset.mobilePosition }}</dd>
            </div>
          </dl>
          <button
            type="button"
            class="copy-prompt-btn"
            @click="emit('copy', asset.requiredArtworkDescription, asset.assetId)"
          >
            COPY ART PROMPT
          </button>
        </div>
      </article>
    </div>
    <p v-else class="empty-state">No assets match the current filter.</p>

    <!-- Spec vs Manifest Diff Callout -->
    <div v-if="specOnlyAssets.length" class="diff-callout">
      <div class="diff-head">
        <span class="label-mono warn-label">• SPEC VS. MANIFEST MISMATCH</span>
        <p>
          <code>reference-spec.json</code> lists <strong>{{ specOnlyAssets.length }} extra asset(s)</strong>
          not registered in <code>data/asset-manifest.json</code>:
        </p>
      </div>
      <ul class="diff-list">
        <li v-for="extra in specOnlyAssets" :key="extra.id">
          <code>{{ extra.id }}</code> — {{ extra.purpose }} ({{ extra.aspectRatio }})
        </li>
      </ul>
    </div>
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
  max-width: 70ch;
  color: var(--ref-muted);
  font-size: 1.5rem;
}

.ref-desc code {
  font-family: var(--font-mono);
  font-size: 1.25rem;
  color: var(--ref-text);
  background: var(--ref-surface-alt);
  padding: 0.15rem 0.5rem;
  border-radius: 0.4rem;
}

.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.2rem;
}

.pill-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.filter-pill {
  padding: 0.65rem 1.4rem;
  border-radius: 9999px;
  border: 1px solid var(--ref-border);
  background: var(--ref-surface);
  color: var(--ref-muted);
  font-family: var(--font-mono);
  font-size: 1.05rem;
  letter-spacing: 0.1em;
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

.asset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(30rem, 1fr));
  gap: 1.6rem;
}

.asset-card {
  display: flex;
  flex-direction: column;
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  overflow: hidden;
}

.asset-card.is-live {
  border-color: var(--ref-accent-border);
}

.asset-preview {
  position: relative;
  width: 100%;
  max-height: 28rem;
  background: var(--ref-surface-alt);
  border-bottom: 1px solid var(--ref-border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.asset-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 25%;
}

.asset-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  text-align: center;
  padding: 1.6rem;
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(to right, var(--ref-border) 1px, transparent 1px),
    linear-gradient(to bottom, var(--ref-border) 1px, transparent 1px);
  background-size: 24px 24px;
}

.ph-dims {
  font-family: var(--font-mono);
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--ref-text);
}

.ph-ratio {
  font-family: var(--font-mono);
  font-size: 1.15rem;
  color: var(--ref-muted);
}

.ph-type {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  color: var(--ref-muted);
  text-transform: uppercase;
}

.status-badge {
  position: absolute;
  top: 1.0rem;
  right: 1.0rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.status-badge.is-ok {
  background: var(--color-accent-green);
  color: #000000;
}

.status-badge.is-miss {
  background: rgba(0, 0, 0, 0.78);
  color: #ffd54f;
  border: 1px solid rgba(255, 213, 79, 0.45);
}

.asset-body {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.6rem;
  flex: 1;
}

.asset-top {
  display: flex;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.asset-section {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  color: var(--ref-accent-text);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.asset-priority {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: var(--ref-muted);
}

.asset-id {
  font-size: 1.45rem;
  letter-spacing: -0.01em;
  text-transform: none;
  color: var(--ref-text);
}

.asset-file {
  font-family: var(--font-mono);
  font-size: 1.1rem;
  color: var(--ref-muted);
  word-break: break-all;
}

.asset-prompt {
  font-size: 1.3rem;
  line-height: 1.5;
  color: var(--ref-text);
}

.asset-meta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.0rem;
  border-radius: 0.8rem;
  background: var(--ref-surface-alt);
  border: 1px solid var(--ref-border);
  font-size: 1.2rem;
}

.asset-meta > div {
  display: grid;
  grid-template-columns: 6.2rem 1fr;
  gap: 0.8rem;
}

.asset-meta dt {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  color: var(--ref-muted);
  text-transform: uppercase;
}

.asset-meta dd {
  color: var(--ref-text);
  line-height: 1.35;
}

.copy-prompt-btn {
  margin-top: auto;
  width: 100%;
  padding: 0.85rem 1.2rem;
  border-radius: 0.8rem;
  border: 1px solid var(--ref-border);
  background: var(--ref-surface-alt);
  color: var(--ref-text);
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.copy-prompt-btn:hover {
  background: var(--color-accent-green);
  color: #000000;
  border-color: var(--color-accent-green);
}

.empty-state {
  padding: 2.4rem;
  text-align: center;
  color: var(--ref-muted);
  border: 1px dashed var(--ref-border);
  border-radius: 1.2rem;
}

.diff-callout {
  padding: 1.8rem;
  border-radius: 1.2rem;
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.0rem;
}

.warn-label {
  color: #d97706;
}

.diff-head p {
  font-size: 1.35rem;
  color: var(--ref-text);
  margin-top: 0.4rem;
}

.diff-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 1.28rem;
  color: var(--ref-text);
  padding-left: 1.6rem;
  list-style: disc;
}

.diff-list code,
.diff-head code {
  font-family: var(--font-mono);
  font-size: 1.15rem;
  background: var(--ref-surface-alt);
  padding: 0.1rem 0.4rem;
  border-radius: 0.3rem;
}
</style>
