<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value?: number
  min?: number
  max?: number
  label?: string
}>()

const pct = computed(() => {
  const lo = props.min ?? 0
  const hi = props.max ?? 100
  const v = props.value ?? lo
  return Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100))
})
</script>

<template>
  <div class="ai-range">
    <div v-if="label" class="flex items-center justify-between mb-1">
      <span class="text-xs text-[var(--ai-fg-muted)]">{{ label }}</span>
      <span class="text-xs font-medium tabular-nums">{{ value }}</span>
    </div>
    <div class="h-1.5 rounded-full bg-[var(--ai-bg-elevated)] overflow-hidden">
      <div
        class="h-full rounded-full bg-[var(--ai-accent)] transition-all duration-300"
        :style="{ width: `${pct}%` }"
      />
    </div>
  </div>
</template>
