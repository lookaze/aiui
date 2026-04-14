import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Surface, ComponentDescriptor, AgentMessage } from '../core/types'
import { resolveJsonPointer, setJsonPointer } from '../core/json-pointer'

export const useSurfacesStore = defineStore('surfaces', () => {
  const surfaces = ref<Map<string, Surface>>(new Map())
  const stack = ref<string[]>([])

  const activeSurfaceId = computed(() =>
    stack.value.length ? stack.value[stack.value.length - 1] : null,
  )

  const activeSurface = computed(() =>
    activeSurfaceId.value ? surfaces.value.get(activeSurfaceId.value) ?? null : null,
  )

  function createSurface(id: string, catalogId?: string) {
    const surface: Surface = {
      id,
      catalogId,
      components: new Map(),
      dataModel: {},
    }
    surfaces.value.set(id, surface)
    if (!stack.value.includes(id)) {
      stack.value.push(id)
    }
  }

  function updateComponents(surfaceId: string, components: ComponentDescriptor[], root?: string) {
    const surface = surfaces.value.get(surfaceId)
    if (!surface) return
    for (const c of components) {
      surface.components.set(c.id, c)
    }
    if (root) surface.root = root
  }

  function updateDataModel(surfaceId: string, path: string, value: unknown) {
    const surface = surfaces.value.get(surfaceId)
    if (!surface) return
    setJsonPointer(surface.dataModel, path, value)
  }

  function deleteSurface(id: string) {
    surfaces.value.delete(id)
    stack.value = stack.value.filter((s) => s !== id)
  }

  function pushSurface(id: string) {
    stack.value = [...stack.value.filter((s) => s !== id), id]
  }

  function popSurface() {
    if (stack.value.length > 1) {
      stack.value = stack.value.slice(0, -1)
    }
  }

  function resolveData(surfaceId: string, path: string): unknown {
    const surface = surfaces.value.get(surfaceId)
    if (!surface) return undefined
    return resolveJsonPointer(surface.dataModel, path)
  }

  function processMessage(msg: AgentMessage) {
    switch (msg.type) {
      case 'createSurface':
        createSurface(msg.surfaceId, msg.catalogId)
        break
      case 'updateComponents':
        updateComponents(msg.surfaceId, msg.components, msg.root)
        break
      case 'updateDataModel':
        updateDataModel(msg.surfaceId, msg.path, msg.value)
        break
      case 'deleteSurface':
        deleteSurface(msg.surfaceId)
        break
    }
  }

  return {
    surfaces,
    stack,
    activeSurfaceId,
    activeSurface,
    createSurface,
    updateComponents,
    updateDataModel,
    deleteSurface,
    pushSurface,
    popSurface,
    resolveData,
    processMessage,
  }
})
