<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../../stores/surfaces'

const props = defineProps<{
  label?: string
  modelValue?: string
  placeholder?: string
  multiline?: boolean
  surfaceId?: string
  /** data model path for bidirectional binding */
  bindPath?: string
  validationRegexp?: string
  required?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const store = useSurfacesStore()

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

const isValid = computed(() => {
  if (!props.validationRegexp) return true
  try {
    return new RegExp(props.validationRegexp).test(value.value)
  } catch { return true }
})
</script>

<template>
  <label class="ai-text-input block">
    <span v-if="label" class="input-label">
      {{ label }}
      <span v-if="required" class="text-[var(--ai-error)]">*</span>
    </span>
    <textarea
      v-if="multiline"
      v-model="value"
      :placeholder="placeholder"
      class="input-field ai-focus-ring"
      :class="{ '!border-[var(--ai-error)]': !isValid && value }"
      rows="3"
    />
    <input
      v-else
      v-model="value"
      type="text"
      :placeholder="placeholder"
      class="input-field ai-focus-ring"
      :class="{ '!border-[var(--ai-error)]': !isValid && value }"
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
  line-height: 1.5;
  color: var(--ai-fg-default);
  background: var(--ai-bg-surface);
  border: 1px solid var(--ai-border);
  border-radius: var(--ai-radius);
  transition: border-color 0.15s, box-shadow 0.15s;
  font-family: inherit;
  resize: vertical;
}
.input-field:hover {
  border-color: var(--ai-fg-subtle);
}
.input-field:focus {
  outline: none;
  border-color: var(--ai-border-focus);
  box-shadow: var(--ai-ring);
}
.input-field::placeholder {
  color: var(--ai-fg-subtle);
}
</style>
