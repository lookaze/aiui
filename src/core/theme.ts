import { computed, watch } from 'vue'
import type { ThemeTokens, ThemeMode } from './types'
import { usePreferencesStore } from '../stores/preferences'

// ---------------------------------------------------------------------------
// Presets
// ---------------------------------------------------------------------------

export const lightTokens: ThemeTokens = {
  bgBase:       '#f8f9fa',
  bgSurface:    '#ffffff',
  bgElevated:   '#ffffff',
  bgOverlay:    'rgba(0,0,0,0.4)',

  fgDefault:    '#111827',
  fgMuted:      '#4b5563',
  fgSubtle:     '#9ca3af',
  fgOnAccent:   '#ffffff',

  accent:       '#6366f1',
  accentHover:  '#4f46e5',
  accentActive: '#4338ca',

  border:       '#e5e7eb',
  borderFocus:  '#6366f1',

  success:      '#22c55e',
  warning:      '#f59e0b',
  error:        '#ef4444',
  info:         '#3b82f6',

  shadow:       '0 1px 3px rgba(0,0,0,0.08)',
  ring:         '0 0 0 2px rgba(99,102,241,0.3)',
  radius:       '0.5rem',
  radiusLg:     '0.75rem',
}

export const darkTokens: ThemeTokens = {
  bgBase:       '#09090b',
  bgSurface:    '#18181b',
  bgElevated:   '#27272a',
  bgOverlay:    'rgba(0,0,0,0.6)',

  fgDefault:    '#fafafa',
  fgMuted:      '#a1a1aa',
  fgSubtle:     '#52525b',
  fgOnAccent:   '#ffffff',

  accent:       '#818cf8',
  accentHover:  '#6366f1',
  accentActive: '#4f46e5',

  border:       '#27272a',
  borderFocus:  '#818cf8',

  success:      '#4ade80',
  warning:      '#fbbf24',
  error:        '#f87171',
  info:         '#60a5fa',

  shadow:       '0 1px 3px rgba(0,0,0,0.3)',
  ring:         '0 0 0 2px rgba(129,140,248,0.3)',
  radius:       '0.5rem',
  radiusLg:     '0.75rem',
}

// ---------------------------------------------------------------------------
// Apply tokens as CSS custom properties on :root
// ---------------------------------------------------------------------------

function applyTokens(tokens: ThemeTokens) {
  const root = document.documentElement
  for (const [key, value] of Object.entries(tokens)) {
    const cssVar = `--ai-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`
    root.style.setProperty(cssVar, value)
  }
}

function resolveEffectiveMode(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }
  return mode
}

// ---------------------------------------------------------------------------
// Composable
// ---------------------------------------------------------------------------

export function useTheme() {
  const prefs = usePreferencesStore()

  const effectiveMode = computed(() => resolveEffectiveMode(prefs.themeMode))
  const tokens = computed(() =>
    effectiveMode.value === 'dark' ? darkTokens : lightTokens,
  )

  watch(
    tokens,
    (t) => {
      applyTokens(t)
      document.documentElement.classList.toggle(
        'dark',
        effectiveMode.value === 'dark',
      )
    },
    { immediate: true },
  )

  function toggle() {
    prefs.themeMode = effectiveMode.value === 'dark' ? 'light' : 'dark'
  }

  function setMode(m: ThemeMode) {
    prefs.themeMode = m
  }

  return { effectiveMode, tokens, toggle, setMode }
}
