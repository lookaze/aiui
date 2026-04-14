import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { ThemeMode, UserPreferences } from '../core/types'

const STORAGE_KEY = 'aiui-preferences'

function load(): UserPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as UserPreferences
  } catch { /* ignore corrupt data */ }
  return {
    themeMode: 'system',
    uiDensity: 'normal',
    promptExpanded: false,
    favoriteTools: [],
    recentSurfaces: [],
  }
}

function save(prefs: UserPreferences) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
}

export const usePreferencesStore = defineStore('preferences', () => {
  const initial = load()

  const themeMode = ref<ThemeMode>(initial.themeMode)
  const uiDensity = ref<UserPreferences['uiDensity']>(initial.uiDensity)
  const promptExpanded = ref(initial.promptExpanded)
  const favoriteTools = ref<string[]>(initial.favoriteTools)
  const recentSurfaces = ref<string[]>(initial.recentSurfaces)

  function snapshot(): UserPreferences {
    return {
      themeMode: themeMode.value,
      uiDensity: uiDensity.value,
      promptExpanded: promptExpanded.value,
      favoriteTools: favoriteTools.value,
      recentSurfaces: recentSurfaces.value,
    }
  }

  watch(snapshot, (s) => save(s), { deep: true })

  function addRecentSurface(id: string) {
    recentSurfaces.value = [
      id,
      ...recentSurfaces.value.filter((s) => s !== id),
    ].slice(0, 20)
  }

  function toggleFavorite(tool: string) {
    const idx = favoriteTools.value.indexOf(tool)
    if (idx >= 0) favoriteTools.value.splice(idx, 1)
    else favoriteTools.value.push(tool)
  }

  return {
    themeMode,
    uiDensity,
    promptExpanded,
    favoriteTools,
    recentSurfaces,
    addRecentSurface,
    toggleFavorite,
  }
})
