<script setup lang="ts">
// RefDesignSystem: Live visual catalog of tokens.css paired with reference-spec.json
import referenceSpec from '~/reference-spec.json'

const props = defineProps<{
  searchQuery: string
}>()

const emit = defineEmits<{
  copy: [value: string, label: string]
}>()

interface ColorSwatch {
  group: string
  name: string
  value: string
  cssVar?: string
  note?: string
}

interface TypeSpecimen {
  key: string
  fontSize: string
  lineHeight: string
  letterSpacing: string
  fontWeight: number
  textTransform?: string
  family: 'display' | 'mono'
  sample: string
}

const query = computed(() => props.searchQuery.trim().toLowerCase())

const cssVarMap: Record<string, string> = {
  '#FFFFFF': '--color-bg-white',
  '#000000': '--color-bg-dark',
  '#EAE6F8': '--color-bg-lavender',
  '#DDD8F5': '--color-bg-lavender-dark',
  '#C88470': '--color-bg-sunset',
  '#936068': '--color-bg-sunset-secondary',
  '#C0FB50': '--color-accent-green',
  '#8CA6FF': '--color-accent-blue',
  '#B39DDB': '--color-accent-lavender',
  'rgba(0, 0, 0, 0.45)': '--theme-text-muted (light)',
  'rgba(255, 255, 255, 0.45)': '--theme-text-muted (dark)',
  'rgba(0, 0, 0, 0.12)': '--theme-lines (light)',
  'rgba(255, 255, 255, 0.15)': '--theme-lines (dark)'
}

const colorGroups = computed(() => {
  const c = referenceSpec.colors
  const rawGroups: { title: string; items: ColorSwatch[] }[] = [
    {
      title: 'Primary & Neutrals',
      items: [
        ...Object.entries(c.primary).map(([k, v]) => ({ group: 'Primary', name: k, value: v, cssVar: cssVarMap[v] })),
        ...Object.entries(c.secondary).map(([k, v]) => ({ group: 'Secondary', name: k, value: v, cssVar: cssVarMap[v] }))
      ]
    },
    {
      title: 'Chapter Backgrounds',
      items: Object.entries(c.background).map(([k, v]) => ({ group: 'Background', name: k, value: v, cssVar: cssVarMap[v] }))
    },
    {
      title: 'Accents & Highlights',
      items: Object.entries(c.accent).map(([k, v]) => ({
        group: 'Accent',
        name: k,
        value: v,
        cssVar: cssVarMap[v],
        note: v === '#FFD54F' ? 'Spec only (not in tokens.css)' : undefined
      }))
    },
    {
      title: 'Text & Borders',
      items: [
        ...Object.entries(c.text).map(([k, v]) => ({ group: 'Text', name: k, value: v, cssVar: cssVarMap[v] })),
        ...Object.entries(c.lines).map(([k, v]) => ({ group: 'Lines', name: k, value: v, cssVar: cssVarMap[v] }))
      ]
    }
  ]

  if (!query.value) return rawGroups
  return rawGroups
    .map(g => ({
      ...g,
      items: g.items.filter(
        i =>
          i.name.toLowerCase().includes(query.value) ||
          i.value.toLowerCase().includes(query.value) ||
          (i.cssVar || '').toLowerCase().includes(query.value) ||
          g.title.toLowerCase().includes(query.value)
      )
    }))
    .filter(g => g.items.length > 0)
})

const tokenDiffs = [
  { token: 'Layout padding', current: '--menu-pad: 2.0rem', spec: 'menuPad: 2.0rem', match: true },
  { token: 'Header height', current: '--menu-height: 5.6rem', spec: 'menuHeight: 5.6rem', match: true },
  { token: 'Left rail width', current: '--menu-width: 6.7rem', spec: 'menuWidth: 6.7rem', match: true },
  { token: 'Frame radius', current: '--menu-radius: 2.0rem', spec: 'menuRadius: 2.0rem', match: true },
  { token: 'Accent gold', current: 'Not defined', spec: '#FFD54F', match: false },
  { token: 'AGENTS.md drift', current: 'tokens.css uses --color-accent-green', spec: 'AGENTS.md lists --cl-accent / --frame-pad', match: false },
  { token: 'Z-index modal', current: 'Not defined', spec: 'modal: 70', match: false }
]

const typeSpecimens = computed<TypeSpecimen[]>(() => {
  const s = referenceSpec.typography.scale
  const all: TypeSpecimen[] = [
    { key: 'megaWatermark', ...s.megaWatermark, family: 'display', sample: 'OPS / KEEPERS' },
    { key: 'displayH1', ...s.displayH1, family: 'display', sample: 'REBUILD THE SIGNAL' },
    { key: 'displayH2', ...s.displayH2, family: 'display', sample: 'EVERY PROJECT IS A MISSION' },
    { key: 'sectionH3', ...s.sectionH3, family: 'display', sample: 'From raw input to a clear answer.' },
    { key: 'bodyLead', ...s.bodyLead, family: 'display', sample: 'I turn messy real-world input into software people can use.' },
    { key: 'bodyRegular', ...s.bodyRegular, family: 'display', sample: 'Building full-stack and machine learning applications: invoice OCR, explainable credit risk, and real-time sign language translation.' },
    { key: 'labelMono', ...s.labelMono, family: 'mono', sample: '• 001 // ORIGIN — SIGNAL CARD' },
    { key: 'telemetryMono', ...s.telemetryMono, family: 'mono', sample: 'RELAY 07 // ORBIT 412 KM // SIGNAL LOCKED' }
  ]
  if (!query.value) return all
  return all.filter(
    t =>
      t.key.toLowerCase().includes(query.value) ||
      t.sample.toLowerCase().includes(query.value) ||
      t.fontSize.toLowerCase().includes(query.value)
  )
})

const spacingEntries = computed(() =>
  Object.entries(referenceSpec.designSystem.spacingScale).map(([step, size]) => ({ step, size }))
)

const radiusEntries = computed(() =>
  Object.entries(referenceSpec.designSystem.borderRadius).map(([name, value]) => ({ name, value }))
)

const zLayers = computed(() =>
  Object.entries(referenceSpec.designSystem.zIndexLayers)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
)

const transitionList = computed(() =>
  Object.entries(referenceSpec.designSystem.transitionDefaults).map(([name, value]) => ({ name, value }))
)

const easingActive = ref(false)
let easingTimer: ReturnType<typeof setTimeout> | null = null

const replayEasing = () => {
  easingActive.value = false
  if (easingTimer) clearTimeout(easingTimer)
  easingTimer = setTimeout(() => {
    easingActive.value = true
  }, 60)
}

onUnmounted(() => {
  if (easingTimer) clearTimeout(easingTimer)
})
</script>

<template>
  <section id="ref-design-system" class="ref-section">
    <div class="ref-section-head">
      <span class="label-mono ref-kicker">• 01 // DESIGN SYSTEM</span>
      <h2 class="ref-title">Color Palette, Type Scale & Tokens</h2>
      <p class="ref-desc">
        Live values pulled from <code>reference-spec.json</code> and mapped to <code>assets/css/tokens.css</code>.
        Click any swatch, CSS variable, or curve to copy it.
      </p>
    </div>

    <!-- Color Palette -->
    <div v-for="group in colorGroups" :key="group.title" class="ref-block">
      <h3 class="ref-subtitle label-mono">{{ group.title }}</h3>
      <div class="swatch-grid">
        <button
          v-for="swatch in group.items"
          :key="`${group.title}-${swatch.name}`"
          type="button"
          class="swatch-card"
          @click="emit('copy', swatch.value, swatch.name)"
        >
          <span class="swatch-chip" :style="{ backgroundColor: swatch.value }">
            <span class="swatch-checker" aria-hidden="true" />
            <span class="swatch-fill" :style="{ backgroundColor: swatch.value }" />
          </span>
          <span class="swatch-meta">
            <strong class="swatch-name">{{ swatch.name }}</strong>
            <code class="swatch-val">{{ swatch.value }}</code>
            <span v-if="swatch.cssVar" class="swatch-var">{{ swatch.cssVar }}</span>
            <span v-else-if="swatch.note" class="swatch-note">{{ swatch.note }}</span>
          </span>
        </button>
      </div>
    </div>

    <!-- Token Drift Audit -->
    <div class="ref-block">
      <h3 class="ref-subtitle label-mono">tokens.css vs. Spec / Docs Alignment</h3>
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Current Codebase</th>
              <th>Reference Spec</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tokenDiffs" :key="row.token">
              <td>{{ row.token }}</td>
              <td><code>{{ row.current }}</code></td>
              <td><code>{{ row.spec }}</code></td>
              <td>
                <span class="status-pill" :class="row.match ? 'is-ok' : 'is-warn'">
                  {{ row.match ? 'MATCHED' : 'DRIFT' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Typography Scale -->
    <div class="ref-block">
      <h3 class="ref-subtitle label-mono">Typography Scale (1rem = 10px)</h3>
      <div class="type-list">
        <div v-for="spec in typeSpecimens" :key="spec.key" class="type-row">
          <div class="type-meta">
            <button
              type="button"
              class="copy-inline label-mono"
              @click="emit('copy', `font-size: ${spec.fontSize}; line-height: ${spec.lineHeight}; letter-spacing: ${spec.letterSpacing}; font-weight: ${spec.fontWeight};`, spec.key)"
            >
              {{ spec.key }}
            </button>
            <div class="type-specs">
              <span>{{ spec.fontSize }}</span>
              <span>LH {{ spec.lineHeight }}</span>
              <span>LS {{ spec.letterSpacing }}</span>
              <span>W{{ spec.fontWeight }}</span>
            </div>
          </div>
          <div
            class="type-preview"
            :class="spec.family === 'mono' ? 'is-mono' : 'is-display'"
            :style="{
              fontSize: spec.key === 'megaWatermark' ? 'clamp(3.6rem, 7vw, 8.8rem)' : spec.fontSize,
              lineHeight: spec.lineHeight,
              letterSpacing: spec.letterSpacing,
              fontWeight: spec.fontWeight,
              textTransform: (spec.textTransform as 'uppercase' | 'none' | undefined) || 'none'
            }"
          >
            {{ spec.sample }}
          </div>
        </div>
      </div>
    </div>

    <!-- Spacing, Radius & Z-Index Grid -->
    <div class="metrics-grid">
      <div class="ref-panel">
        <h3 class="ref-subtitle label-mono">Spacing Scale</h3>
        <div class="spacing-list">
          <div v-for="item in spacingEntries" :key="item.step" class="spacing-row">
            <span class="mono-sm">{{ item.step }}</span>
            <span class="mono-sm muted">{{ item.size }}</span>
            <span class="spacing-bar-track">
              <span class="spacing-bar" :style="{ width: `min(100%, calc(${item.size} * 1.4))` }" />
            </span>
          </div>
        </div>
      </div>

      <div class="ref-panel">
        <h3 class="ref-subtitle label-mono">Border Radius</h3>
        <div class="radius-grid">
          <button
            v-for="rad in radiusEntries"
            :key="rad.name"
            type="button"
            class="radius-item"
            @click="emit('copy', rad.value, `radius-${rad.name}`)"
          >
            <span class="radius-box" :style="{ borderRadius: rad.value }" />
            <span class="mono-sm">{{ rad.name }}</span>
            <span class="mono-sm muted">{{ rad.value }}</span>
          </button>
        </div>

        <h3 class="ref-subtitle label-mono" style="margin-top: 2.8rem;">Z-Index Stack</h3>
        <div class="z-stack">
          <div v-for="layer in zLayers" :key="layer.name" class="z-row">
            <span class="mono-sm">{{ layer.name }}</span>
            <span class="z-badge">{{ layer.value }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Transition & Easing Playground -->
    <div class="ref-block">
      <div class="row-between">
        <h3 class="ref-subtitle label-mono" style="margin-bottom: 0;">Transition & Easing Curves</h3>
        <button type="button" class="ref-btn" @click="replayEasing">
          {{ easingActive ? 'RESET & REPLAY' : 'RUN EASING DEMO' }}
        </button>
      </div>
      <div class="easing-list">
        <div v-for="tr in transitionList" :key="tr.name" class="easing-row">
          <div class="easing-meta">
            <strong class="mono-sm">{{ tr.name }}</strong>
            <button
              type="button"
              class="copy-code"
              @click="emit('copy', tr.value, `transition-${tr.name}`)"
            >
              {{ tr.value }}
            </button>
          </div>
          <div class="easing-track">
            <span
              class="easing-puck"
              :class="{ 'is-end': easingActive }"
              :style="{ transition: `transform ${tr.value}` }"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ref-section {
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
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

.ref-desc code {
  font-family: var(--font-mono);
  font-size: 1.3rem;
  color: var(--ref-text);
  background: var(--ref-surface-alt);
  padding: 0.15rem 0.5rem;
  border-radius: 0.4rem;
}

.ref-block {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.ref-subtitle {
  color: var(--ref-text);
  font-size: 1.15rem;
  letter-spacing: 0.14em;
}

.swatch-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(21rem, 1fr));
  gap: 1.2rem;
}

.swatch-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  overflow: hidden;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.swatch-card:hover {
  transform: translateY(-2px);
  border-color: var(--ref-accent-border);
}

.swatch-chip {
  position: relative;
  display: block;
  height: 7.4rem;
  width: 100%;
  border-bottom: 1px solid var(--ref-border);
}

.swatch-checker {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(45deg, rgba(128, 128, 128, 0.2) 25%, transparent 25%),
    linear-gradient(-45deg, rgba(128, 128, 128, 0.2) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgba(128, 128, 128, 0.2) 75%),
    linear-gradient(-45deg, transparent 75%, rgba(128, 128, 128, 0.2) 75%);
  background-size: 14px 14px;
  background-position: 0 0, 0 7px, 7px -7px, -7px 0;
}

.swatch-fill {
  position: absolute;
  inset: 0;
}

.swatch-meta {
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.swatch-name {
  font-size: 1.35rem;
  color: var(--ref-text);
  font-weight: 600;
}

.swatch-val {
  font-family: var(--font-mono);
  font-size: 1.15rem;
  color: var(--ref-muted);
}

.swatch-var {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  color: var(--ref-accent-text);
}

.swatch-note {
  font-family: var(--font-mono);
  font-size: 1.0rem;
  color: #d97706;
}

.ref-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  background: var(--ref-surface);
}

.ref-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 1.35rem;
}

.ref-table th,
.ref-table td {
  text-align: left;
  padding: 1.2rem 1.4rem;
  border-bottom: 1px solid var(--ref-border);
}

.ref-table tr:last-child td {
  border-bottom: none;
}

.ref-table th {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ref-muted);
  background: var(--ref-surface-alt);
}

.ref-table code {
  font-family: var(--font-mono);
  font-size: 1.2rem;
}

.status-pill {
  display: inline-block;
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.status-pill.is-ok {
  background: rgba(192, 251, 80, 0.2);
  color: var(--ref-accent-text);
  border: 1px solid rgba(192, 251, 80, 0.45);
}

.status-pill.is-warn {
  background: rgba(245, 158, 11, 0.16);
  color: #d97706;
  border: 1px solid rgba(245, 158, 11, 0.35);
}

.type-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  overflow: hidden;
  background: var(--ref-surface);
}

.type-row {
  display: grid;
  grid-template-columns: 24rem 1fr;
  gap: 2.0rem;
  align-items: center;
  padding: 2.0rem;
  border-bottom: 1px solid var(--ref-border);
}

.type-row:last-child {
  border-bottom: none;
}

.type-meta {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.copy-inline {
  align-self: flex-start;
  color: var(--ref-accent-text);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: transparent;
  transition: text-decoration-color 0.2s ease;
}

.copy-inline:hover {
  text-decoration-color: currentColor;
}

.type-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 1.05rem;
  color: var(--ref-muted);
}

.type-preview {
  color: var(--ref-text);
  overflow-wrap: break-word;
}

.type-preview.is-display {
  font-family: var(--font-display);
}

.type-preview.is-mono {
  font-family: var(--font-mono);
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.8rem;
}

.ref-panel {
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  padding: 2.0rem;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.spacing-list {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.spacing-row {
  display: grid;
  grid-template-columns: 3.4rem 5.8rem 1fr;
  align-items: center;
  gap: 1.0rem;
}

.spacing-bar-track {
  display: block;
  width: 100%;
  height: 1.0rem;
  background: var(--ref-surface-alt);
  border-radius: 9999px;
  overflow: hidden;
}

.spacing-bar {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--color-accent-green), var(--color-accent-blue));
  border-radius: 9999px;
}

.radius-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
  gap: 1.0rem;
}

.radius-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.0rem 0.6rem;
  border-radius: 0.8rem;
  border: 1px solid var(--ref-border);
  background: var(--ref-surface-alt);
  transition: border-color 0.2s ease;
}

.radius-item:hover {
  border-color: var(--ref-accent-border);
}

.radius-box {
  width: 4.2rem;
  height: 4.2rem;
  border: 2px solid var(--ref-text);
  background: rgba(192, 251, 80, 0.16);
}

.z-stack {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.z-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem 1.0rem;
  border-radius: 0.6rem;
  background: var(--ref-surface-alt);
  border: 1px solid var(--ref-border);
}

.z-badge {
  font-family: var(--font-mono);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--ref-accent-text);
}

.row-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
}

.ref-btn {
  padding: 0.7rem 1.4rem;
  border-radius: 9999px;
  border: 1px solid var(--ref-text);
  background: var(--ref-text);
  color: var(--ref-bg);
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.ref-btn:hover {
  opacity: 0.85;
  transform: translateY(-1px);
}

.easing-list {
  display: flex;
  flex-direction: column;
  gap: 1.0rem;
  background: var(--ref-surface);
  border: 1px solid var(--ref-border);
  border-radius: 1.2rem;
  padding: 1.8rem;
}

.easing-row {
  display: grid;
  grid-template-columns: 28rem 1fr;
  gap: 1.8rem;
  align-items: center;
}

.easing-meta {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.copy-code {
  text-align: left;
  font-family: var(--font-mono);
  font-size: 1.1rem;
  color: var(--ref-muted);
}

.copy-code:hover {
  color: var(--ref-accent-text);
}

.easing-track {
  position: relative;
  height: 3.2rem;
  border-radius: 9999px;
  background: var(--ref-surface-alt);
  border: 1px solid var(--ref-border);
  padding: 0.4rem;
  overflow: hidden;
}

.easing-puck {
  display: block;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 9999px;
  background: var(--color-accent-green);
  transform: translateX(0);
}

.easing-puck.is-end {
  transform: translateX(calc(100cqw - 3.2rem));
}

.easing-track {
  container-type: inline-size;
}

.mono-sm {
  font-family: var(--font-mono);
  font-size: 1.15rem;
  color: var(--ref-text);
}

.muted {
  color: var(--ref-muted);
}

@media (max-width: 900px) {
  .metrics-grid,
  .type-row,
  .easing-row {
    grid-template-columns: 1fr;
  }
}
</style>
