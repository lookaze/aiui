<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  tabs: { id: string; title: string }[]
  modelValue?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const internalActive = ref(props.tabs[0]?.id ?? '')

const activeTab = computed({
  get: () => props.modelValue ?? internalActive.value,
  set: (v) => {
    internalActive.value = v
    emit('update:modelValue', v)
  },
})

function onKeyDown(e: KeyboardEvent, idx: number) {
  let next = idx
  if (e.key === 'ArrowRight') next = (idx + 1) % props.tabs.length
  else if (e.key === 'ArrowLeft') next = (idx - 1 + props.tabs.length) % props.tabs.length
  else return
  e.preventDefault()
  activeTab.value = props.tabs[next].id
  const btn = (e.target as HTMLElement)
    .parentElement
    ?.querySelectorAll<HTMLElement>('[role="tab"]')[next]
  btn?.focus()
}
</script>

<template>
  <div class="ai-tabs">
    <div
      class="flex border-b border-[var(--ai-border)]"
      role="tablist"
    >
      <button
        v-for="(tab, idx) in tabs"
        :key="tab.id"
        role="tab"
        :aria-selected="activeTab === tab.id"
        :tabindex="activeTab === tab.id ? 0 : -1"
        class="tab-btn"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
        @keydown="onKeyDown($event, idx)"
      >
        {{ tab.title }}
      </button>
    </div>
    <div class="pt-3">
      <template v-for="tab in tabs" :key="tab.id">
        <div
          v-show="activeTab === tab.id"
          role="tabpanel"
          :aria-labelledby="tab.id"
        >
          <slot :name="tab.id" />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.tab-btn {
  padding: 0.5rem 1rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ai-fg-muted);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: all 0.15s;
  margin-bottom: -1px;
}
.tab-btn:hover {
  color: var(--ai-fg-default);
}
.tab-btn.active {
  color: var(--ai-accent);
  border-bottom-color: var(--ai-accent);
}
.tab-btn:focus-visible {
  outline: none;
  box-shadow: var(--ai-ring);
  border-radius: var(--ai-radius) var(--ai-radius) 0 0;
}
</style>
