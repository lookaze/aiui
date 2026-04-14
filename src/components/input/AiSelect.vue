<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSurfacesStore } from '../../stores/surfaces'

const props = defineProps<{
  label?: string
  options?: { label: string; value: string }[]
  modelValue?: string | string[]
  multiple?: boolean
  display?: 'dropdown' | 'chips' | 'radio'
  surfaceId?: string
  bindPath?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | string[]): void
}>()

const store = useSurfacesStore()
const dropdownOpen = ref(false)

const value = computed({
  get: () => {
    if (props.bindPath && props.surfaceId) {
      return store.resolveData(props.surfaceId, props.bindPath) as string | string[] ?? (props.multiple ? [] : '')
    }
    return props.modelValue ?? (props.multiple ? [] : '')
  },
  set: (v: string | string[]) => {
    if (props.bindPath && props.surfaceId) {
      store.updateDataModel(props.surfaceId, props.bindPath, v)
    }
    emit('update:modelValue', v)
  },
})

function isSelected(optValue: string) {
  return Array.isArray(value.value) ? value.value.includes(optValue) : value.value === optValue
}

function toggle(optValue: string) {
  if (props.multiple) {
    const arr = Array.isArray(value.value) ? [...value.value] : []
    const idx = arr.indexOf(optValue)
    if (idx >= 0) arr.splice(idx, 1)
    else arr.push(optValue)
    value.value = arr
  } else {
    value.value = optValue
    dropdownOpen.value = false
  }
}

const displayMode = computed(() => props.display ?? 'chips')
const selectedLabel = computed(() => {
  if (Array.isArray(value.value)) {
    return value.value
      .map((v) => props.options?.find((o) => o.value === v)?.label ?? v)
      .join(', ')
  }
  return props.options?.find((o) => o.value === value.value)?.label ?? value.value
})
</script>

<template>
  <div class="ai-select">
    <span v-if="label" class="input-label">{{ label }}</span>

    <!-- Chips mode -->
    <div v-if="displayMode === 'chips'" class="flex flex-wrap gap-2">
      <button
        v-for="opt in options"
        :key="opt.value"
        type="button"
        class="chip"
        :class="{ selected: isSelected(opt.value) }"
        @click="toggle(opt.value)"
      >
        {{ opt.label }}
      </button>
    </div>

    <!-- Radio mode -->
    <div v-else-if="displayMode === 'radio'" class="flex flex-col gap-2">
      <label
        v-for="opt in options"
        :key="opt.value"
        class="radio-option"
        :class="{ selected: isSelected(opt.value) }"
      >
        <span
          class="radio-dot"
          :class="{ active: isSelected(opt.value) }"
        />
        <input
          type="radio"
          :value="opt.value"
          :checked="isSelected(opt.value)"
          class="sr-only"
          @change="toggle(opt.value)"
        />
        <span class="text-sm">{{ opt.label }}</span>
      </label>
    </div>

    <!-- Dropdown mode -->
    <div v-else class="relative">
      <button
        type="button"
        class="dropdown-trigger ai-focus-ring"
        @click="dropdownOpen = !dropdownOpen"
      >
        <span :class="{ 'text-[var(--ai-fg-subtle)]': !selectedLabel }">
          {{ selectedLabel || 'Select...' }}
        </span>
        <svg class="w-4 h-4 text-[var(--ai-fg-subtle)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <Transition name="dropdown">
        <div v-if="dropdownOpen" class="dropdown-menu">
          <button
            v-for="opt in options"
            :key="opt.value"
            type="button"
            class="dropdown-item"
            :class="{ selected: isSelected(opt.value) }"
            @click="toggle(opt.value)"
          >
            {{ opt.label }}
          </button>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.input-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ai-fg-muted);
  margin-bottom: 0.375rem;
}

/* Chips */
.chip {
  padding: 0.375rem 0.875rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 500;
  border: 1px solid var(--ai-border);
  background: var(--ai-bg-surface);
  color: var(--ai-fg-muted);
  cursor: pointer;
  transition: all 0.15s;
}
.chip:hover {
  border-color: var(--ai-accent);
  color: var(--ai-fg-default);
}
.chip.selected {
  background: var(--ai-accent);
  border-color: var(--ai-accent);
  color: var(--ai-fg-on-accent);
}

/* Radio */
.radio-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0;
  cursor: pointer;
  transition: color 0.15s;
}
.radio-option:hover { color: var(--ai-fg-default); }
.radio-option.selected { color: var(--ai-accent); }
.radio-dot {
  width: 1rem;
  height: 1rem;
  border-radius: 9999px;
  border: 2px solid var(--ai-border);
  transition: all 0.15s;
  flex-shrink: 0;
  position: relative;
}
.radio-dot.active {
  border-color: var(--ai-accent);
}
.radio-dot.active::after {
  content: '';
  position: absolute;
  inset: 2px;
  border-radius: 9999px;
  background: var(--ai-accent);
}

/* Dropdown */
.dropdown-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  border: 1px solid var(--ai-border);
  border-radius: var(--ai-radius);
  background: var(--ai-bg-surface);
  color: var(--ai-fg-default);
  cursor: pointer;
  transition: border-color 0.15s;
}
.dropdown-trigger:hover { border-color: var(--ai-fg-subtle); }
.dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 50;
  background: var(--ai-bg-surface);
  border: 1px solid var(--ai-border);
  border-radius: var(--ai-radius);
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
  padding: 0.25rem;
  max-height: 200px;
  overflow-y: auto;
}
.dropdown-item {
  display: block;
  width: 100%;
  text-align: left;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  border: none;
  background: transparent;
  color: var(--ai-fg-default);
  cursor: pointer;
  border-radius: calc(var(--ai-radius) - 2px);
  transition: background 0.1s;
}
.dropdown-item:hover { background: var(--ai-bg-elevated); }
.dropdown-item.selected { color: var(--ai-accent); font-weight: 500; }

.dropdown-enter-active { transition: opacity 0.15s, transform 0.15s; }
.dropdown-leave-active { transition: opacity 0.1s, transform 0.1s; }
.dropdown-enter-from,
.dropdown-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
