<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../../stores/surfaces'

const props = defineProps<{
  label?: string
  modelValue?: number
  min?: number
  max?: number
  step?: number
  placeholder?: string
  surfaceId?: string
  bindPath?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | undefined): void
}>()

const store = useSurfacesStore()

const value = computed({
  get: () => {
    if (props.bindPath && props.surfaceId) {
      const v = store.resolveData(props.surfaceId, props.bindPath)
      return typeof v === 'number' ? v : undefined
    }
    return props.modelValue
  },
  set: (v: number | undefined) => {
    if (props.bindPath && props.surfaceId) {
      store.updateDataModel(props.surfaceId, props.bindPath, v)
    }
    emit('update:modelValue', v)
  },
})

function onInput(e: Event) {
  const raw = (e.target as HTMLInputElement).value
  value.value = raw === '' ? undefined : Number(raw)
}

function increment() {
  const s = props.step ?? 1
  const next = (value.value ?? 0) + s
  if (props.max !== undefined && next > props.max) return
  value.value = next
}

function decrement() {
  const s = props.step ?? 1
  const next = (value.value ?? 0) - s
  if (props.min !== undefined && next < props.min) return
  value.value = next
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'ArrowUp') { e.preventDefault(); increment() }
  if (e.key === 'ArrowDown') { e.preventDefault(); decrement() }
}
</script>

<template>
  <label class="ai-number-input block">
    <span v-if="label" class="input-label">{{ label }}</span>
    <div class="input-wrapper">
      <button type="button" class="stepper" tabindex="-1" @click="decrement" aria-label="Decrease">
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12" /></svg>
      </button>
      <input
        type="number"
        :value="value"
        :min="min"
        :max="max"
        :step="step"
        :placeholder="placeholder"
        class="num-field ai-focus-ring"
        @input="onInput"
        @keydown="onKeyDown"
      />
      <button type="button" class="stepper" tabindex="-1" @click="increment" aria-label="Increase">
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
      </button>
    </div>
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
.input-wrapper {
  display: flex;
  align-items: center;
  border: 1px solid var(--ai-border);
  border-radius: var(--ai-radius);
  overflow: hidden;
  transition: border-color 0.15s;
}
.input-wrapper:focus-within {
  border-color: var(--ai-border-focus);
  box-shadow: var(--ai-ring);
}
.num-field {
  flex: 1;
  border: none;
  outline: none;
  padding: 0.5rem 0.5rem;
  font-size: 0.875rem;
  text-align: center;
  color: var(--ai-fg-default);
  background: var(--ai-bg-surface);
  font-family: inherit;
  -moz-appearance: textfield;
  min-width: 0;
}
.num-field::-webkit-inner-spin-button,
.num-field::-webkit-outer-spin-button {
  -webkit-appearance: none;
}
.stepper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  background: var(--ai-bg-elevated);
  border: none;
  color: var(--ai-fg-muted);
  cursor: pointer;
  padding: 0.5rem 0;
  transition: background 0.15s, color 0.15s;
}
.stepper:hover {
  background: var(--ai-border);
  color: var(--ai-fg-default);
}
</style>
