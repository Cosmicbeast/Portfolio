<script setup lang="ts">
// SectionCommsNode: Chapter 06 contact "Comms Node" form. Without a backend, submitting
// composes a pre-filled email in the visitor's mail app (mailto:) from the validated fields.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStoryState } from '~/composables/useStoryState'
import { useParallax } from '~/composables/useParallax'
import storyData from '~/data/story.json'

interface CommsForm {
  name: string
  category: string
  email: string
  phone: string
  message: string
}

type FieldKey = 'name' | 'category' | 'email' | 'message'

const comms = storyData.chapters.comms

const sectionRef = ref<HTMLElement | null>(null)
const form = reactive<CommsForm>({ name: '', category: '', email: '', phone: '', message: '' })
const errors = reactive<Partial<Record<FieldKey, string>>>({})
const status = ref<'idle' | 'error' | 'sent'>('idle')
const { setChapter, setTheme } = useStoryState()
const { initSectionParallax } = useParallax()
let ctx: gsap.Context | null = null

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = (): boolean => {
  errors.name = form.name.trim() ? undefined : 'Callsign required.'
  errors.category = form.category ? undefined : 'Pick a channel.'
  errors.email = EMAIL_PATTERN.test(form.email.trim()) ? undefined : 'Valid return frequency (email) required.'
  errors.message = form.message.trim().length >= 10 ? undefined : 'Transmission needs at least 10 characters.'
  return !errors.name && !errors.category && !errors.email && !errors.message
}

const handleSubmit = () => {
  if (!validate()) {
    status.value = 'error'
    return
  }

  const subject = `[COMMS NODE] ${form.category} — ${form.name.trim()}`
  const body = [
    `Name / Org: ${form.name.trim()}`,
    `Category: ${form.category}`,
    `Email: ${form.email.trim()}`,
    `Phone: ${form.phone.trim() || '—'}`,
    '',
    form.message.trim()
  ].join('\n')

  window.location.href = `mailto:${comms.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  status.value = 'sent'
}

onMounted(() => {
  if (!import.meta.client || !sectionRef.value) return

  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => {
        setChapter('comms')
        setTheme('dark')
      },
      onEnterBack: () => {
        setChapter('comms')
        setTheme('dark')
      }
    })

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    gsap.fromTo(
      '.comms-field',
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.07,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.comms-form',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    )

    // Layered Parallax System driven by parallax-config.json
    initSectionParallax('chapter-comms', sectionRef.value)
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    id="chapter-comms"
    ref="sectionRef"
    class="stage-comms"
    aria-label="Chapter 06: Comms Node"
  >
    <!-- Depth layers: radar sweep + drifting watermark -->
    <div class="comms-bg" aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none" class="comms-radar">
        <circle cx="200" cy="200" r="190" stroke="rgba(192, 251, 80, 0.18)" />
        <circle cx="200" cy="200" r="130" stroke="rgba(192, 251, 80, 0.14)" stroke-dasharray="4 6" />
        <circle cx="200" cy="200" r="70" stroke="rgba(140, 166, 255, 0.25)" />
        <line x1="10" y1="200" x2="390" y2="200" stroke="rgba(255, 255, 255, 0.08)" />
        <line x1="200" y1="10" x2="200" y2="390" stroke="rgba(255, 255, 255, 0.08)" />
        <path d="M200 200 L200 10 A190 190 0 0 1 334 66 Z" fill="rgba(192, 251, 80, 0.08)" class="comms-radar__sweep" />
      </svg>
      <span class="comms-watermark">COMMS</span>
    </div>

    <div class="comms-inner">
      <!-- Left: channel info -->
      <div class="comms-info">
        <span class="label-mono comms-index">{{ comms.index }}</span>
        <h2 class="display-h1 comms-headline">{{ comms.headline }}</h2>
        <p class="comms-lede">{{ comms.lede }}</p>

        <dl class="comms-meta">
          <div class="comms-meta__row">
            <dt class="telemetry-mono">STATUS</dt>
            <dd class="telemetry-mono comms-online">● NODE ONLINE</dd>
          </div>
          <div class="comms-meta__row">
            <dt class="telemetry-mono">LATENCY</dt>
            <dd class="telemetry-mono">{{ comms.responseTime }}</dd>
          </div>
          <div class="comms-meta__row">
            <dt class="telemetry-mono">DIRECT LINE</dt>
            <dd>
              <a :href="`mailto:${comms.email}`" class="telemetry-mono comms-direct">{{ comms.email }}</a>
            </dd>
          </div>
        </dl>
      </div>

      <!-- Right: transmission form -->
      <div class="comms-panel">
        <div class="comms-panel__head flex justify-between items-center">
          <span class="label-mono">DIRECT COMMUNICATIONS</span>
          <span class="telemetry-mono comms-panel__tag">// ENCRYPTED</span>
        </div>

        <form class="comms-form" novalidate @submit.prevent="handleSubmit">
          <div class="comms-field">
            <label for="comms-name" class="label-mono">NAME / ORG <span aria-hidden="true">*</span></label>
            <input
              id="comms-name"
              v-model="form.name"
              type="text"
              autocomplete="name"
              required
              :aria-invalid="!!errors.name"
              :aria-describedby="errors.name ? 'comms-name-err' : undefined"
            >
            <span v-if="errors.name" id="comms-name-err" class="comms-error telemetry-mono">{{ errors.name }}</span>
          </div>

          <div class="comms-field">
            <label for="comms-category" class="label-mono">CATEGORY <span aria-hidden="true">*</span></label>
            <select
              id="comms-category"
              v-model="form.category"
              required
              :aria-invalid="!!errors.category"
              :aria-describedby="errors.category ? 'comms-category-err' : undefined"
            >
              <option value="" disabled>Select a channel</option>
              <option v-for="cat in comms.categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
            <span v-if="errors.category" id="comms-category-err" class="comms-error telemetry-mono">{{ errors.category }}</span>
          </div>

          <div class="comms-field comms-field--half">
            <label for="comms-email" class="label-mono">EMAIL ADDRESS <span aria-hidden="true">*</span></label>
            <input
              id="comms-email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              required
              :aria-invalid="!!errors.email"
              :aria-describedby="errors.email ? 'comms-email-err' : undefined"
            >
            <span v-if="errors.email" id="comms-email-err" class="comms-error telemetry-mono">{{ errors.email }}</span>
          </div>

          <div class="comms-field comms-field--half">
            <label for="comms-phone" class="label-mono">WHATSAPP / PHONE</label>
            <input id="comms-phone" v-model="form.phone" type="tel" autocomplete="tel">
          </div>

          <div class="comms-field comms-field--full">
            <label for="comms-message" class="label-mono">MESSAGE / TRANSMISSION DETAILS <span aria-hidden="true">*</span></label>
            <textarea
              id="comms-message"
              v-model="form.message"
              rows="5"
              required
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'comms-message-err' : undefined"
            />
            <span v-if="errors.message" id="comms-message-err" class="comms-error telemetry-mono">{{ errors.message }}</span>
          </div>

          <div class="comms-field comms-field--full comms-submit-row">
            <button type="submit" class="comms-submit label-mono">
              {{ comms.submitLabel }} <span aria-hidden="true">→</span>
            </button>
            <p class="comms-status telemetry-mono" role="status" aria-live="polite">
              <template v-if="status === 'sent'">TRANSMISSION HANDED TO YOUR MAIL APP. HIT SEND TO COMPLETE.</template>
              <template v-else-if="status === 'error'">SIGNAL REJECTED: CHECK THE MARKED FIELDS.</template>
              <template v-else>OPENS YOUR EMAIL APP WITH THE TRANSMISSION PRE-FILLED.</template>
            </p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage-comms {
  position: relative;
  min-height: 100vh;
  background: radial-gradient(circle at 75% 30%, #1A1530 0%, #0B0A12 55%, #000000 100%);
  color: #FFFFFF;
  padding: 14rem clamp(2rem, 5vw, 6rem) 10rem;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.comms-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.comms-radar {
  position: absolute;
  top: 8%;
  right: -10%;
  width: clamp(32.0rem, 55vw, 80.0rem);
  height: auto;
  will-change: transform;
}

.comms-radar__sweep {
  transform-origin: 200px 200px;
  animation: comms-sweep 6s linear infinite;
}

@keyframes comms-sweep {
  to { transform: rotate(360deg); }
}

.comms-watermark {
  position: absolute;
  bottom: -2rem;
  left: 0;
  font-family: var(--font-display);
  font-size: clamp(10.0rem, 22vw, 32.0rem);
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: rgba(255, 255, 255, 0.04);
  white-space: nowrap;
  will-change: transform;
}

.comms-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 6.4rem;
  align-items: start;
}

@media (min-width: 992px) {
  .comms-inner {
    grid-template-columns: 1fr 1.1fr;
    gap: 8.0rem;
  }
}

.comms-info {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
}

.comms-index {
  color: var(--color-accent-green);
}

.comms-headline {
  margin: 0;
  line-height: 0.94;
  color: #FFFFFF;
}

.comms-lede {
  max-width: 48.0rem;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.6;
  margin: 0;
}

.comms-meta {
  margin: 1.2rem 0 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.comms-meta__row {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  padding: 1.2rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.comms-meta__row dt {
  color: rgba(255, 255, 255, 0.45);
}

.comms-meta__row dd {
  margin: 0;
  text-align: right;
}

.comms-online {
  color: var(--color-accent-green);
}

.comms-direct {
  color: #FFFFFF;
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.comms-direct:hover {
  color: var(--color-accent-green);
  border-color: var(--color-accent-green);
}

/* Panel */
.comms-panel {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--menu-radius);
  padding: clamp(2.0rem, 3vw, 3.2rem);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  will-change: transform;
}

.comms-panel__head {
  padding-bottom: 1.6rem;
  margin-bottom: 2.4rem;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.18);
}

.comms-panel__tag {
  color: var(--color-accent-blue);
}

.comms-form {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.0rem;
}

@media (min-width: 768px) {
  .comms-form {
    grid-template-columns: 1fr 1fr;
  }
  .comms-field--full {
    grid-column: 1 / -1;
  }
}

.comms-field {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.comms-field label {
  color: rgba(255, 255, 255, 0.6);
}

.comms-field label span {
  color: var(--color-accent-green);
}

.comms-field input,
.comms-field select,
.comms-field textarea {
  width: 100%;
  padding: 1.2rem 1.4rem;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 0.8rem;
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 1.4rem;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.comms-field select {
  appearance: none;
  background-image: linear-gradient(45deg, transparent 50%, #C0FB50 50%), linear-gradient(135deg, #C0FB50 50%, transparent 50%);
  background-position: calc(100% - 2rem) 50%, calc(100% - 1.5rem) 50%;
  background-size: 0.5rem 0.5rem;
  background-repeat: no-repeat;
}

.comms-field select option {
  background: #0B0A12;
}

.comms-field textarea {
  resize: vertical;
  min-height: 14.0rem;
}

.comms-field input:focus-visible,
.comms-field select:focus-visible,
.comms-field textarea:focus-visible {
  outline: none;
  border-color: var(--color-accent-green);
  box-shadow: 0 0 0 3px rgba(192, 251, 80, 0.18);
}

.comms-field [aria-invalid='true'] {
  border-color: #FF6B6B;
}

.comms-error {
  color: #FF8A8A;
}

.comms-submit-row {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-top: 0.8rem;
}

.comms-submit {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  padding: 1.4rem 2.8rem;
  background-color: var(--color-accent-green);
  color: #000000;
  font-weight: 700;
  letter-spacing: 0.14em;
  border-radius: 9999px;
  cursor: pointer;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.comms-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(192, 251, 80, 0.3);
}

.comms-submit:active {
  transform: scale(0.97);
}

.comms-status {
  margin: 0;
  color: rgba(255, 255, 255, 0.5);
}

@media (prefers-reduced-motion: reduce) {
  .comms-radar__sweep {
    animation: none;
  }
}

@media (max-width: 768px) {
  .stage-comms {
    padding-top: 10rem;
    padding-bottom: 6rem;
  }
  .comms-meta__row {
    flex-direction: column;
    gap: 0.4rem;
  }
  .comms-meta__row dd {
    text-align: left;
  }
}
</style>
