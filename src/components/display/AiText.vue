<script setup lang="ts">
defineProps<{
  text?: string
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'overline'
}>()
</script>

<template>
  <component
    :is="
      variant === 'h1' ? 'h1' :
      variant === 'h2' ? 'h2' :
      variant === 'h3' ? 'h3' :
      variant === 'h4' ? 'h4' : 'p'
    "
    class="ai-text"
    :class="{
      'text-2xl font-bold tracking-tight': variant === 'h1',
      'text-xl font-semibold tracking-tight': variant === 'h2',
      'text-lg font-semibold': variant === 'h3',
      'text-base font-medium': variant === 'h4',
      'text-sm leading-relaxed': !variant || variant === 'body',
      'text-xs text-[var(--ai-fg-muted)]': variant === 'caption',
      'text-[0.65rem] uppercase tracking-widest font-semibold text-[var(--ai-fg-subtle)]': variant === 'overline',
    }"
  >
    {{ text }}<slot v-if="!text" />
  </component>
</template>
