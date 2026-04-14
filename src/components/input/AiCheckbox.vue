<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../../stores/surfaces'

const props = defineProps<{
  label?: string
  modelValue?: boolean
  surfaceId?: string
  bindPath?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const store = useSurfacesStore()

const value = computed({
  get: () => {
    if (props.bindPath && props.surfaceId) {
      return !!store.resolveData(props.surfaceId, props.bindPath)
    }
    return props.modelValue ?? false
  },
  set: (v: boolean) => {
    if (props.bindPath && props.surfaceId) {
      store.updateDataModel(props.surfaceId, props.bindPath, v)
    }
    emit('update:modelValue', v)
  },
})
</script>

<template>
  <label class="ai-checkbox inline-flex items-center gap-2.5 cursor-pointer select-none">
    <span class="check-box ai-focus-ring" :class="{ checked: value }">
      <svg v-if="value" class="w-3 h-3 text-[var(--ai-fg-on-accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <input
        type="checkbox"
        :checked="value"
        class="sr-only"
        @change="value = !value"
      />
    </span>
    <span v-if="label" class="text-sm text-[var(--ai-fg-default)]">{{ label }}</span>
  </label>
</template>

<style scoped>
.check-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 0.25rem;
  border: 1.5px solid var(--ai-border);
  background: var(--ai-bg-surface);
  transition: all 0.15s;
  flex-shrink: 0;
}
.check-box.checked {
  background: var(--ai-accent);
  border-color: var(--ai-accent);
}
.check-box:hover {
  border-color: var(--ai-accent);
}
</style>
