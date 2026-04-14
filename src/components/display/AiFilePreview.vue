<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name?: string
  url?: string
  mimeType?: string
  size?: number
}>()

const ext = computed(() => {
  if (props.name) return props.name.split('.').pop()?.toLowerCase() ?? ''
  if (props.mimeType) return props.mimeType.split('/').pop() ?? ''
  return ''
})

const category = computed(() => {
  const m = props.mimeType ?? ''
  if (m.startsWith('image/')) return 'image'
  if (m.startsWith('audio/')) return 'audio'
  if (m.startsWith('video/')) return 'video'
  if (m === 'application/pdf' || ext.value === 'pdf') return 'pdf'
  if (['csv', 'xlsx', 'xls'].includes(ext.value)) return 'spreadsheet'
  return 'file'
})

const icon = computed(() => {
  const icons: Record<string, string> = {
    image: '🖼',
    audio: '🎵',
    video: '🎬',
    pdf: '📄',
    spreadsheet: '📊',
    file: '📎',
  }
  return icons[category.value] ?? '📎'
})

const sizeFormatted = computed(() => {
  if (!props.size) return ''
  if (props.size < 1024) return `${props.size} B`
  if (props.size < 1024 * 1024) return `${(props.size / 1024).toFixed(1)} KB`
  return `${(props.size / (1024 * 1024)).toFixed(1)} MB`
})
</script>

<template>
  <div class="ai-file-preview flex items-center gap-3 p-3 rounded-[var(--ai-radius)] border border-[var(--ai-border)] bg-[var(--ai-bg-surface)]">
    <div v-if="category === 'image' && url" class="w-12 h-12 rounded overflow-hidden flex-shrink-0">
      <img :src="url" :alt="name" class="w-full h-full object-cover" />
    </div>
    <div v-else class="w-12 h-12 rounded bg-[var(--ai-bg-elevated)] flex items-center justify-center text-xl flex-shrink-0">
      {{ icon }}
    </div>
    <div class="min-w-0 flex-1">
      <p class="text-sm font-medium truncate text-[var(--ai-fg-default)]">{{ name || 'Unnamed file' }}</p>
      <p class="text-xs text-[var(--ai-fg-subtle)]">
        {{ ext.toUpperCase() }}<span v-if="sizeFormatted"> &middot; {{ sizeFormatted }}</span>
      </p>
    </div>
  </div>
</template>
