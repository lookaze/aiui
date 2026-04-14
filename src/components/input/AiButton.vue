<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  label?: string
}>()

const emit = defineEmits<{
  (e: 'action'): void
}>()
</script>

<template>
  <button
    type="button"
    class="ai-button ai-focus-ring"
    :class="[
      variant ?? 'secondary',
      size ?? 'md',
    ]"
    :disabled="disabled"
    @click="emit('action')"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<style scoped>
.ai-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  font-weight: 500;
  border: 1px solid transparent;
  border-radius: var(--ai-radius);
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;
  white-space: nowrap;
}
.ai-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.sm { font-size: 0.75rem; padding: 0.375rem 0.75rem; }
.md { font-size: 0.8125rem; padding: 0.5rem 1rem; }
.lg { font-size: 0.875rem; padding: 0.625rem 1.25rem; }

/* Variants */
.primary {
  background: var(--ai-accent);
  color: var(--ai-fg-on-accent);
}
.primary:hover:not(:disabled) { background: var(--ai-accent-hover); }
.primary:active:not(:disabled) { background: var(--ai-accent-active); }

.secondary {
  background: var(--ai-bg-surface);
  border-color: var(--ai-border);
  color: var(--ai-fg-default);
}
.secondary:hover:not(:disabled) { background: var(--ai-bg-elevated); }

.ghost {
  background: transparent;
  color: var(--ai-fg-muted);
}
.ghost:hover:not(:disabled) { background: var(--ai-bg-elevated); color: var(--ai-fg-default); }

.danger {
  background: var(--ai-error);
  color: white;
}
.danger:hover:not(:disabled) { opacity: 0.9; }
</style>
