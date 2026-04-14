<script setup lang="ts">
defineProps<{
  columns?: number | string
  gap?: string
}>()
</script>

<template>
  <div
    class="ai-grid grid"
    :style="{
      gridTemplateColumns: typeof columns === 'number'
        ? `repeat(${columns}, minmax(0, 1fr))`
        : columns || 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: gap || '0.75rem',
    }"
  >
    <slot />
  </div>
</template>
