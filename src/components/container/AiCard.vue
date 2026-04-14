<script setup lang="ts">
defineProps<{
  variant?: 'default' | 'outlined' | 'elevated'
}>()
</script>

<template>
  <div
    class="ai-card rounded-[var(--ai-radius-lg)] p-4 transition-shadow"
    :class="{
      'bg-[var(--ai-bg-surface)] border border-[var(--ai-border)]': variant !== 'elevated',
      'bg-[var(--ai-bg-elevated)] shadow-md': variant === 'elevated',
    }"
  >
    <slot />
  </div>
</template>
