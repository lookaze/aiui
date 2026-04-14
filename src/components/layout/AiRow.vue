<script setup lang="ts">
defineProps<{
  justify?: 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly'
  align?: 'start' | 'end' | 'center' | 'stretch' | 'baseline'
  gap?: string
}>()
</script>

<template>
  <div
    class="ai-row flex"
    :class="[
      justify === 'start' ? 'justify-start' :
      justify === 'end' ? 'justify-end' :
      justify === 'center' ? 'justify-center' :
      justify === 'between' ? 'justify-between' :
      justify === 'around' ? 'justify-around' :
      justify === 'evenly' ? 'justify-evenly' : '',
      align === 'start' ? 'items-start' :
      align === 'end' ? 'items-end' :
      align === 'center' ? 'items-center' :
      align === 'stretch' ? 'items-stretch' :
      align === 'baseline' ? 'items-baseline' : 'items-stretch',
    ]"
    :style="{ gap: gap || '0.75rem' }"
  >
    <slot />
  </div>
</template>
