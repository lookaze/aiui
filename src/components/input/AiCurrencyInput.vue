<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSurfacesStore } from '../../stores/surfaces'

const props = defineProps<{
  label?: string
  modelValue?: number
  currency?: string
  locale?: string
  surfaceId?: string
  bindPath?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | undefined): void
}>()

const store = useSurfacesStore()
const focused = ref(false)

const rawValue = computed({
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

const symbol = computed(() => {
  const parts = new Intl.NumberFormat(props.locale ?? 'en-US', {
    style: 'currency',
    currency: props.currency ?? 'USD',
  }).formatToParts(0)
  return parts.find((p) => p.type === 'currency')?.value ?? '$'
})

const displayValue = computed(() => {
  if (rawValue.value === undefined) return ''
  if (focused.value) return String(rawValue.value)
  return new Intl.NumberFormat(props.locale ?? 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rawValue.value)
})

function onInput(e: Event) {
  const raw = (e.target as HTMLInputElement).value.replace(/[^0-9.\-]/g, '')
  rawValue.value = raw === '' ? undefined : Number(raw)
}
</script>

<template>
  <label class="ai-currency-input block">
    <span v-if="label" class="input-label">{{ label }}</span>
    <div class="input-wrapper" :class="{ focused }">
      <span class="symbol">{{ symbol }}</span>
      <input
        type="text"
        inputmode="decimal"
        :value="displayValue"
        class="currency-field ai-focus-ring"
        placeholder="0.00"
        @input="onInput"
        @focus="focused = true"
        @blur="focused = false"
      />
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
  transition: border-color 0.15s, box-shadow 0.15s;
}
.input-wrapper.focused {
  border-color: var(--ai-border-focus);
  box-shadow: var(--ai-ring);
}
.symbol {
  padding: 0.5rem 0 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: var(--ai-fg-subtle);
  font-weight: 500;
  user-select: none;
}
.currency-field {
  flex: 1;
  border: none;
  outline: none;
  padding: 0.5rem 0.75rem 0.5rem 0.25rem;
  font-size: 0.875rem;
  color: var(--ai-fg-default);
  background: transparent;
  font-family: inherit;
  min-width: 0;
}
.currency-field::placeholder {
  color: var(--ai-fg-subtle);
}
</style>
