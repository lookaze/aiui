<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value?: number
  currency?: string
  locale?: string
}>()

const formatted = computed(() => {
  if (props.value === undefined || props.value === null) return '—'
  return new Intl.NumberFormat(props.locale ?? 'en-US', {
    style: 'currency',
    currency: props.currency ?? 'USD',
  }).format(props.value)
})
</script>

<template>
  <span class="ai-currency tabular-nums font-medium">{{ formatted }}</span>
</template>
