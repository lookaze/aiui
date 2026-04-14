<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../../stores/surfaces'

const props = defineProps<{
  label?: string
  modelValue?: number
  min?: number
  max?: number
  step?: number
  surfaceId?: string
  bindPath?: string
  showValue?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

const store = useSurfacesStore()

const lo = computed(() => props.min ?? 0)
const hi = computed(() => props.max ?? 100)

const value = computed({
  get: () => {
    if (props.bindPath && props.surfaceId) {
      const v = store.resolveData(props.surfaceId, props.bindPath)
      return typeof v === 'number' ? v : lo.value
    }
    return props.modelValue ?? lo.value
  },
  set: (v: number) => {
    if (props.bindPath && props.surfaceId) {
      store.updateDataModel(props.surfaceId, props.bindPath, v)
    }
    emit('update:modelValue', v)
  },
})

const pct = computed(() =>
  ((value.value - lo.value) / (hi.value - lo.value)) * 100,
)

function onInput(e: Event) {
  value.value = Number((e.target as HTMLInputElement).value)
}
</script>

<template>
  <label class="ai-range-slider block">
    <span v-if="label" class="input-label">
      {{ label }}
      <span v-if="showValue !== false" class="float-right tabular-nums font-normal">{{ value }}</span>
    </span>
    <input
      type="range"
      :value="value"
      :min="lo"
      :max="hi"
      :step="step ?? 1"
      class="range-track"
      :style="{ '--pct': `${pct}%` }"
      @input="onInput"
    />
  </label>
</template>

<style scoped>
.input-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ai-fg-muted);
  margin-bottom: 0.5rem;
}
.range-track {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 9999px;
  background: linear-gradient(
    to right,
    var(--ai-accent) 0%,
    var(--ai-accent) var(--pct),
    var(--ai-bg-elevated) var(--pct),
    var(--ai-bg-elevated) 100%
  );
  outline: none;
  cursor: pointer;
}
.range-track::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: var(--ai-accent);
  border: 2px solid var(--ai-bg-surface);
  box-shadow: 0 1px 3px rgba(0,0,0,0.15);
  cursor: grab;
  transition: transform 0.1s;
}
.range-track::-webkit-slider-thumb:active {
  transform: scale(1.15);
  cursor: grabbing;
}
.range-track::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: var(--ai-accent);
  border: 2px solid var(--ai-bg-surface);
  box-shadow: 0 1px 3px rgba(0,0,0,0.15);
  cursor: grab;
}
.range-track:focus-visible {
  box-shadow: var(--ai-ring);
}
</style>
