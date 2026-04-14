<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  label?: string
  accept?: string
  multiple?: boolean
}>()

const emit = defineEmits<{
  (e: 'files', files: File[]): void
}>()

const isDragging = ref(false)
const files = ref<File[]>([])
const inputEl = ref<HTMLInputElement | null>(null)

function onDrop(e: DragEvent) {
  isDragging.value = false
  const dropped = Array.from(e.dataTransfer?.files ?? [])
  addFiles(dropped)
}

function onPick(e: Event) {
  const picked = Array.from((e.target as HTMLInputElement).files ?? [])
  addFiles(picked)
}

function addFiles(newFiles: File[]) {
  if (props.multiple) {
    files.value = [...files.value, ...newFiles]
  } else {
    files.value = newFiles.slice(0, 1)
  }
  emit('files', files.value)
}

function remove(idx: number) {
  files.value.splice(idx, 1)
  emit('files', files.value)
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
</script>

<template>
  <div class="ai-file-upload">
    <span v-if="label" class="input-label">{{ label }}</span>
    <div
      class="drop-zone"
      :class="{ dragging: isDragging }"
      @dragover.prevent="isDragging = true"
      @dragleave="isDragging = false"
      @drop.prevent="onDrop"
      @click="inputEl?.click()"
    >
      <input
        ref="inputEl"
        type="file"
        :accept="accept"
        :multiple="multiple"
        class="sr-only"
        @change="onPick"
      />
      <svg class="w-8 h-8 mx-auto mb-2 text-[var(--ai-fg-subtle)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
      </svg>
      <p class="text-sm text-[var(--ai-fg-muted)]">Drop files here or <span class="text-[var(--ai-accent)] font-medium">browse</span></p>
      <p v-if="accept" class="text-xs text-[var(--ai-fg-subtle)] mt-1">{{ accept }}</p>
    </div>
    <div v-if="files.length" class="mt-2 flex flex-col gap-1.5">
      <div
        v-for="(f, idx) in files"
        :key="idx"
        class="file-item"
      >
        <div class="min-w-0 flex-1">
          <p class="text-sm truncate">{{ f.name }}</p>
          <p class="text-xs text-[var(--ai-fg-subtle)]">{{ formatSize(f.size) }}</p>
        </div>
        <button
          type="button"
          class="remove-btn"
          @click.stop="remove(idx)"
          aria-label="Remove file"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.input-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ai-fg-muted);
  margin-bottom: 0.375rem;
}
.drop-zone {
  border: 2px dashed var(--ai-border);
  border-radius: var(--ai-radius-lg);
  padding: 1.5rem 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}
.drop-zone:hover,
.drop-zone.dragging {
  border-color: var(--ai-accent);
  background: rgba(99, 102, 241, 0.05);
}
.file-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--ai-border);
  border-radius: var(--ai-radius);
  background: var(--ai-bg-surface);
}
.remove-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--ai-radius);
  border: none;
  background: transparent;
  color: var(--ai-fg-subtle);
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.15s;
}
.remove-btn:hover {
  background: var(--ai-bg-elevated);
  color: var(--ai-error);
}
</style>
