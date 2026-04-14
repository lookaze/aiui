import { shallowReactive, type Component as VueComponent } from 'vue'

interface RegistryEntry {
  component: VueComponent
  defaultProps?: Record<string, unknown>
}

const registry = shallowReactive(new Map<string, RegistryEntry>())

export function registerComponent(
  type: string,
  component: VueComponent,
  defaultProps?: Record<string, unknown>,
) {
  registry.set(type, { component, defaultProps })
}

export function resolveComponent(type: string): RegistryEntry | undefined {
  return registry.get(type)
}

export function registeredTypes(): string[] {
  return Array.from(registry.keys())
}

export { registry }
