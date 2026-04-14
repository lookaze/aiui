import { useSurfacesStore } from '../stores/surfaces'
import { usePreferencesStore } from '../stores/preferences'

export function useKeyboard() {
  const surfaces = useSurfacesStore()
  const prefs = usePreferencesStore()

  function onKeyDown(e: KeyboardEvent) {
    const target = e.target as HTMLElement
    const isInput =
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.isContentEditable

    // "/" focuses the prompt bar (only when not already in an input)
    if (e.key === '/' && !isInput && !e.metaKey && !e.ctrlKey) {
      e.preventDefault()
      prefs.promptExpanded = true
      return
    }

    // Cmd/Ctrl+K toggle prompt
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault()
      prefs.promptExpanded = !prefs.promptExpanded
      return
    }

    // Escape pops the z-stack (when not in an input)
    if (e.key === 'Escape' && !isInput) {
      e.preventDefault()
      surfaces.popSurface()
      return
    }
  }

  return { onKeyDown }
}
