<script lang="ts">
export default { name: 'DynamicComponent' }
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useSurfacesStore } from '../stores/surfaces'
import { resolveComponent } from '../core/registry'
import { isBound } from '../core/types'
import type { ComponentDescriptor } from '../core/types'

const props = defineProps<{
  surfaceId: string
  componentId: string
  /** Scoped data path prefix for template-rendered children */
  scopePath?: string
}>()

const store = useSurfacesStore()

const descriptor = computed((): ComponentDescriptor | undefined => {
  const surface = store.surfaces.get(props.surfaceId)
  return surface?.components.get(props.componentId)
})

const resolved = computed(() => {
  if (!descriptor.value) return null
  return resolveComponent(descriptor.value.component) ?? null
})

const resolvedProps = computed(() => {
  const desc = descriptor.value
  if (!desc) return {}
  const { id, component, children, ...rest } = desc
  const result: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(rest)) {
    if (isBound(value)) {
      const fullPath = props.scopePath
        ? `${props.scopePath}${value.path}`
        : value.path
      result[key] = store.resolveData(props.surfaceId, fullPath)
    } else {
      result[key] = value
    }
  }

  result.surfaceId = props.surfaceId
  result.componentId = props.componentId
  result.descriptor = desc
  result.scopePath = props.scopePath

  return result
})

const childIds = computed((): string[] => {
  const desc = descriptor.value
  if (!desc?.children) return []
  if (Array.isArray(desc.children)) return desc.children
  return []
})

const templateChildren = computed(() => {
  const desc = descriptor.value
  if (!desc?.children || Array.isArray(desc.children)) return null
  const tmpl = desc.children as { componentId: string; path: string }
  const fullPath = props.scopePath
    ? `${props.scopePath}${tmpl.path}`
    : tmpl.path
  const data = store.resolveData(props.surfaceId, fullPath)
  if (!Array.isArray(data)) return null
  return data.map((_, i) => ({
    componentId: tmpl.componentId,
    scopePath: `${fullPath}/${i}`,
  }))
})
</script>

<template>
  <component
    v-if="resolved && descriptor"
    :is="resolved.component"
    v-bind="resolvedProps"
  >
    <template v-if="childIds.length" #default>
      <DynamicComponent
        v-for="childId in childIds"
        :key="childId"
        :surface-id="surfaceId"
        :component-id="childId"
        :scope-path="scopePath"
      />
    </template>
    <template v-else-if="templateChildren" #default>
      <DynamicComponent
        v-for="(tc, idx) in templateChildren"
        :key="idx"
        :surface-id="surfaceId"
        :component-id="tc.componentId"
        :scope-path="tc.scopePath"
      />
    </template>
  </component>
  <div
    v-else-if="!resolved && descriptor"
    class="px-2 py-1 text-xs text-ai-fg-subtle border border-dashed border-ai-border rounded"
  >
    Unknown: {{ descriptor?.component }}
  </div>
</template>
