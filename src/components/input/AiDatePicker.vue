<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../../stores/surfaces'

const props = defineProps<{
  label?: string
  modelValue?: string
  enableDate?: boolean
  enableTime?: boolean
  surfaceId?: string
  bindPath?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const store = useSurfacesStore()

const inputType = computed(() => {
  if (props.enableDate !== false && props.enableTime) return 'datetime-local'
  if (props.enableTime && props.enableDate === false) return 'time'
  return 'date'
})

const value = computed({
  get: () => {
    if (props.bindPath && props.surfaceId) {
      return (store.resolveData(props.surfaceId, props.bindPath) as string) ?? ''
    }
    return props.modelValue ?? ''
  },
  set: (v: string) => {
    if (props.bindPath && props.surfaceId) {
      store.updateDataModel(props.surfaceId, props.bindPath, v)
    }
    emit('update:modelValue', v)
  },
})
</script>

<template>
  <label class="ai-date-picker block">
    <span v-if="label" class="input-label">{{ label }}</span>
    <input
      v-model="value"
      :type="inputType"
      class="input-field ai-focus-ring"
    />
  </label>
</template>

<style scoped>
.input-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ai-fg-muted);
  margin-bottom: 0.375rem;
}
.input-field {
  display: block;
  width: 100%;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: var(--ai-fg-default);
  background: var(--ai-bg-surface);
  border: 1px solid var(--ai-border);
  border-radius: var(--ai-radius);
  font-family: inherit;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.input-field:focus {
  outline: none;
  border-color: var(--ai-border-focus);
  box-shadow: var(--ai-ring);
}
</style>
