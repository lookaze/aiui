<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../stores/surfaces'
import DynamicComponent from './DynamicComponent.vue'

const props = defineProps<{ surfaceId: string }>()
const store = useSurfacesStore()

const surface = computed(() => store.surfaces.get(props.surfaceId))
const rootId = computed(() => surface.value?.root)
</script>

<template>
  <div
    v-if="surface"
    class="surface-renderer h-full w-full bg-[var(--ai-bg-surface)] p-4 md:p-6"
  >
    <DynamicComponent
      v-if="rootId"
      :surface-id="surfaceId"
      :component-id="rootId"
    />
    <div v-else class="flex items-center justify-center h-full">
      <p class="text-ai-fg-subtle text-sm">Surface loading...</p>
    </div>
  </div>
</template>
