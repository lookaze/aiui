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

function toggle() {
  value.value = !value.value
}
</script>

<template>
  <label class="ai-toggle inline-flex items-center gap-2.5 cursor-pointer select-none">
    <button
      type="button"
      role="switch"
      :aria-checked="value"
      class="toggle-track ai-focus-ring"
      :class="{ on: value }"
      @click="toggle"
    >
      <span class="toggle-thumb" :class="{ on: value }" />
    </button>
    <span v-if="label" class="text-sm text-[var(--ai-fg-default)]">{{ label }}</span>
  </label>
</template>

<style scoped>
.toggle-track {
  position: relative;
  width: 2.5rem;
  height: 1.375rem;
  border-radius: 9999px;
  background: var(--ai-bg-elevated);
  border: 1px solid var(--ai-border);
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  flex-shrink: 0;
  padding: 0;
}
.toggle-track.on {
  background: var(--ai-accent);
  border-color: var(--ai-accent);
}
.toggle-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 1rem;
  height: 1rem;
  border-radius: 9999px;
  background: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.15);
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.toggle-thumb.on {
  transform: translateX(1.125rem);
}
</style>
