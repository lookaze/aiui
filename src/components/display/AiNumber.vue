<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value?: number
  precision?: number
  locale?: string
}>()

const formatted = computed(() => {
  if (props.value === undefined || props.value === null) return '—'
  return new Intl.NumberFormat(props.locale ?? 'en-US', {
    minimumFractionDigits: props.precision ?? 0,
    maximumFractionDigits: props.precision ?? 2,
  }).format(props.value)
})
</script>

<template>
  <span class="ai-number tabular-nums font-medium">{{ formatted }}</span>
</template>
