<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../stores/surfaces'
import SurfaceRenderer from './SurfaceRenderer.vue'

const store = useSurfacesStore()

const layers = computed(() => {
  const ids = store.stack
  const total = ids.length
  return ids.map((id, index) => {
    const depth = total - 1 - index
    const isActive = depth === 0
    const scale = isActive ? 1 : 1 - depth * 0.05
    const translateZ = isActive ? 0 : -depth * 80
    const opacity = isActive ? 1 : Math.max(0.3, 1 - depth * 0.25)
    const blur = isActive ? 0 : depth * 4
    return { id, depth, isActive, scale, translateZ, opacity, blur }
  })
})
</script>

<template>
  <div class="z-stack-viewport flex-1 relative">
    <div
      v-if="layers.length === 0"
      class="absolute inset-0 flex items-center justify-center"
    >
      <p class="text-ai-fg-subtle text-sm">
        No active surfaces. Use the prompt below to get started.
      </p>
    </div>

    <transition-group name="surface">
      <div
        v-for="layer in layers"
        :key="layer.id"
        class="surface-layer"
        :class="{ 'pointer-events-none': !layer.isActive }"
        :style="{
          transform: `translateZ(${layer.translateZ}px) scale(${layer.scale})`,
          opacity: layer.opacity,
          filter: layer.blur ? `blur(${layer.blur}px)` : 'none',
          zIndex: layers.length - layer.depth,
        }"
      >
        <SurfaceRenderer :surface-id="layer.id" />
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.surface-layer {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              filter 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform, opacity, filter;
  border-radius: var(--ai-radius-lg);
  overflow: auto;
}

.surface-enter-active {
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.3s ease-out;
}
.surface-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.2s ease-in;
}
.surface-enter-from {
  transform: translateZ(-200px) scale(0.9);
  opacity: 0;
}
.surface-leave-to {
  transform: translateZ(100px) scale(1.03);
  opacity: 0;
}
</style>
