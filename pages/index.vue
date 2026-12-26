<script setup lang="ts">
// The Drift: a story-world portfolio told as one continuous scroll
import SectionHero from '~/components/sections/SectionHero.vue'
import SectionIntroSplit from '~/components/sections/SectionIntroSplit.vue'
import SectionSignal from '~/components/sections/SectionSignal.vue'
import SectionMatrixWipe from '~/components/sections/SectionMatrixWipe.vue'
import SectionMissions from '~/components/sections/SectionMissions.vue'
import SectionArchiveVault from '~/components/sections/SectionArchiveVault.vue'
import SectionArchiveDossier from '~/components/sections/SectionArchiveDossier.vue'
import SectionArsenal from '~/components/sections/SectionArsenal.vue'
import SectionCommsNode from '~/components/sections/SectionCommsNode.vue'
import TheFooterMonoliths from '~/components/layout/TheFooterMonoliths.vue'
</script>

<template>
  <div class="story-experience">
    <!-- 01 Genesis: hero card over the parallax sky -->
    <SectionHero />

    <!-- 01 Origin: who the Signalwright is (about) -->
    <SectionIntroSplit />

    <!-- 02 Signal: panoramic telemetry + core philosophy -->
    <SectionSignal />

    <!-- Bridge: vertical capsule matrix wipe -->
    <SectionMatrixWipe />

    <!-- 03 Missions: project deck + engaged mission log -->
    <SectionMissions />

    <!-- 04 Archive: relay vault mask, then click & hold to decrypt the service record -->
    <SectionArchiveVault />
    <SectionArchiveDossier />

    <!-- 05 Arsenal: tool disciplines triptych -->
    <SectionArsenal />

    <!-- 06 Comms Node: contact form -->
    <SectionCommsNode />

    <!-- Exit: rising monolith footer -->
    <TheFooterMonoliths />
  </div>
</template>

<style scoped>
.story-experience {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}
</style>
