<script setup lang="ts">
// Pale block that grows behind the navigation with scroll depth
import { useLenis } from '~/composables/useLenis'

const { progress } = useLenis()

const barTransform = computed(() => {
  return `scaleX(${progress.value})`
})
</script>

<template>
  <div class="hud-progress-track" aria-hidden="true">
    <div
      class="hud-progress-fill"
      :style="{ transform: barTransform }"
    />
  </div>
</template>

<style scoped>
.hud-progress-track {
  position: absolute;
  inset: 0 0 0 var(--menu-width);
  z-index: -1;
  overflow: hidden;
  border-top-right-radius: var(--menu-radius);
  pointer-events: none;
}

.hud-progress-fill {
  width: 100%;
  height: 100%;
  background-color: var(--theme-lines);
  transform-origin: left center;
  transform: scaleX(0);
  will-change: transform;
  transition: transform 0.05s linear;
}

@media (max-width: 768px) {
  .hud-progress-track {
    left: 5rem;
  }
}
</style>
