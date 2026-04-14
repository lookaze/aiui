<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value?: string
  format?: 'date' | 'time' | 'datetime' | 'relative'
  locale?: string
}>()

const formatted = computed(() => {
  if (!props.value) return '—'
  const d = new Date(props.value)
  if (isNaN(d.getTime())) return props.value

  if (props.format === 'relative') {
    const rtf = new Intl.RelativeTimeFormat(props.locale ?? 'en', { numeric: 'auto' })
    const diff = d.getTime() - Date.now()
    const absDiff = Math.abs(diff)
    if (absDiff < 60_000) return rtf.format(Math.round(diff / 1000), 'second')
    if (absDiff < 3_600_000) return rtf.format(Math.round(diff / 60_000), 'minute')
    if (absDiff < 86_400_000) return rtf.format(Math.round(diff / 3_600_000), 'hour')
    return rtf.format(Math.round(diff / 86_400_000), 'day')
  }

  const opts: Intl.DateTimeFormatOptions =
    props.format === 'time'
      ? { hour: '2-digit', minute: '2-digit' }
      : props.format === 'datetime'
        ? { dateStyle: 'medium', timeStyle: 'short' }
        : { dateStyle: 'medium' }

  return new Intl.DateTimeFormat(props.locale ?? 'en-US', opts).format(d)
})
</script>

<template>
  <time class="ai-date text-sm" :datetime="value">{{ formatted }}</time>
</template>
