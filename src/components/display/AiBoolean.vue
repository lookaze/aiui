<script setup lang="ts">
defineProps<{
  value?: boolean
  trueLabel?: string
  falseLabel?: string
}>()
</script>

<template>
  <span
    class="ai-boolean inline-flex items-center gap-1.5 text-sm font-medium"
    :class="value ? 'text-[var(--ai-success)]' : 'text-[var(--ai-fg-subtle)]'"
  >
    <span
      class="inline-block w-2 h-2 rounded-full"
      :class="value ? 'bg-[var(--ai-success)]' : 'bg-[var(--ai-fg-subtle)]'"
    />
    {{ value ? (trueLabel || 'Yes') : (falseLabel || 'No') }}
  </span>
</template>
