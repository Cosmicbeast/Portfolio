<script setup lang="ts">
// Persistent top-right PORTAL pill: jumps to the Comms Node contact form
import { useLenis } from '~/composables/useLenis'

const props = defineProps<{
  label?: string
  target?: string
}>()

const { scrollTo } = useLenis()

const handleClick = (e: MouseEvent) => {
  e.preventDefault()
  scrollTo(props.target || '#chapter-comms')
}
</script>

<template>
  <a
    :href="target || '#chapter-comms'"
    class="btn-portal label-mono"
    @click="handleClick"
  >
    {{ label || 'PORTAL' }}
  </a>
</template>

<style scoped>
.btn-portal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 2.4rem;
  background-color: var(--theme-btn-bg);
  color: var(--theme-btn-text);
  border: 1px solid var(--theme-line-outer);
  border-radius: 9999px;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.12em;
  cursor: pointer;
  pointer-events: auto;
  transition: transform var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast), box-shadow var(--transition-fast);
}

.btn-portal:hover {
  transform: scale(1.03);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.btn-portal:active {
  transform: scale(0.97);
}

@media (max-width: 768px) {
  .btn-portal {
    padding: 0.6rem 1.6rem;
    font-size: 1.0rem;
    letter-spacing: 0.08em;
  }
}
</style>
