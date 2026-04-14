<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { usePreferencesStore } from '../stores/preferences'

const prefs = usePreferencesStore()
const expanded = ref(prefs.promptExpanded)
const input = ref('')
const inputEl = ref<HTMLTextAreaElement | null>(null)

const emit = defineEmits<{
  (e: 'submit', value: string): void
  (e: 'command', value: string): void
}>()

watch(expanded, (v) => {
  prefs.promptExpanded = v
  if (v) nextTick(() => inputEl.value?.focus())
})

function expand() {
  expanded.value = true
}

function collapse() {
  expanded.value = false
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    if (input.value) {
      input.value = ''
    } else {
      collapse()
    }
    e.stopPropagation()
    return
  }
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    submit()
  }
}

function submit() {
  const value = input.value.trim()
  if (!value) return
  if (value.startsWith('/')) {
    emit('command', value.slice(1))
  } else {
    emit('submit', value)
  }
  input.value = ''
}

defineExpose({ expand, collapse })
</script>

<template>
  <div class="prompt-bar-wrapper">
    <!-- Collapsed pill -->
    <button
      v-if="!expanded"
      class="prompt-pill"
      @click="expand"
    >
      <svg class="w-4 h-4 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
      <span class="text-sm">Ask anything&hellip;</span>
      <kbd class="prompt-kbd">/</kbd>
    </button>

    <!-- Expanded chat panel -->
    <div v-else class="prompt-expanded">
      <div class="prompt-header">
        <span class="text-xs font-medium text-ai-fg-muted uppercase tracking-wider">Prompt</span>
        <button
          class="prompt-close"
          @click="collapse"
          aria-label="Close prompt"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div class="prompt-input-row">
        <textarea
          ref="inputEl"
          v-model="input"
          class="prompt-textarea"
          placeholder="Type a message or /command..."
          rows="1"
          @keydown="handleKeyDown"
        />
        <button
          class="prompt-send"
          :disabled="!input.trim()"
          @click="submit"
          aria-label="Send"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.prompt-bar-wrapper {
  flex-shrink: 0;
  padding: 0.75rem 1rem;
  display: flex;
  justify-content: center;
}

.prompt-pill {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: var(--ai-bg-surface);
  border: 1px solid var(--ai-border);
  border-radius: 9999px;
  color: var(--ai-fg-muted);
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: var(--ai-shadow);
  max-width: 400px;
  width: 100%;
  justify-content: center;
}
.prompt-pill:hover {
  border-color: var(--ai-border-focus);
  color: var(--ai-fg-default);
}

.prompt-kbd {
  font-size: 0.65rem;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  border: 1px solid var(--ai-border);
  background: var(--ai-bg-base);
  color: var(--ai-fg-subtle);
  font-family: monospace;
  line-height: 1;
}

.prompt-expanded {
  width: 100%;
  max-width: 640px;
  background: var(--ai-bg-surface);
  border: 1px solid var(--ai-border);
  border-radius: var(--ai-radius-lg);
  box-shadow: var(--ai-shadow);
  overflow: hidden;
}

.prompt-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--ai-border);
}

.prompt-close {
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
  transition: all 0.15s;
}
.prompt-close:hover {
  background: var(--ai-bg-elevated);
  color: var(--ai-fg-default);
}

.prompt-input-row {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  padding: 0.75rem;
}

.prompt-textarea {
  flex: 1;
  resize: none;
  border: none;
  outline: none;
  background: transparent;
  color: var(--ai-fg-default);
  font-size: 0.875rem;
  line-height: 1.5;
  font-family: inherit;
  min-height: 1.5rem;
  max-height: 8rem;
  overflow-y: auto;
}
.prompt-textarea::placeholder {
  color: var(--ai-fg-subtle);
}

.prompt-send {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--ai-radius);
  border: none;
  background: var(--ai-accent);
  color: var(--ai-fg-on-accent);
  cursor: pointer;
  transition: all 0.15s;
  flex-shrink: 0;
}
.prompt-send:hover:not(:disabled) {
  background: var(--ai-accent-hover);
}
.prompt-send:disabled {
  opacity: 0.4;
  cursor: default;
}
</style>
