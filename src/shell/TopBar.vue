<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from '../core/theme'
import { useSurfacesStore } from '../stores/surfaces'

const { effectiveMode, toggle } = useTheme()
const surfaces = useSurfacesStore()

const stackDepth = computed(() => surfaces.stack.length)
const canGoBack = computed(() => stackDepth.value > 1)
</script>

<template>
  <header class="top-bar">
    <div class="flex items-center gap-2">
      <button
        v-if="canGoBack"
        class="icon-btn"
        @click="surfaces.popSurface()"
        aria-label="Go back"
        title="Go back (Esc)"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <span class="text-sm font-semibold tracking-tight text-[var(--ai-fg-default)]">AIUI</span>
      <span v-if="stackDepth > 0" class="text-xs text-[var(--ai-fg-subtle)] tabular-nums">
        {{ stackDepth }} surface{{ stackDepth !== 1 ? 's' : '' }}
      </span>
    </div>
    <div class="flex items-center gap-1">
      <button
        class="icon-btn"
        @click="toggle"
        :aria-label="effectiveMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        <svg v-if="effectiveMode === 'dark'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
        <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>
    </div>
  </header>
</template>

<style scoped>
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  flex-shrink: 0;
  border-bottom: 1px solid var(--ai-border);
  background: var(--ai-bg-surface);
}
.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--ai-radius);
  border: none;
  background: transparent;
  color: var(--ai-fg-muted);
  cursor: pointer;
  transition: all 0.15s;
}
.icon-btn:hover {
  background: var(--ai-bg-elevated);
  color: var(--ai-fg-default);
}
</style>
