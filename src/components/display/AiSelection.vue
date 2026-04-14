<script setup lang="ts">
defineProps<{
  value?: string | string[]
  options?: { label: string; value: string }[]
}>()
</script>

<template>
  <div class="ai-selection flex flex-wrap gap-1.5">
    <span
      v-for="opt in options"
      :key="opt.value"
      class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors"
      :class="
        (Array.isArray(value) ? value.includes(opt.value) : value === opt.value)
          ? 'bg-[var(--ai-accent)] text-[var(--ai-fg-on-accent)]'
          : 'bg-[var(--ai-bg-elevated)] text-[var(--ai-fg-muted)]'
      "
    >
      {{ opt.label }}
    </span>
  </div>
</template>
