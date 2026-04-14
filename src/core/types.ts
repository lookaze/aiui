import type { Component as VueComponent } from 'vue'

// ---------------------------------------------------------------------------
// Component descriptor model (inspired by A2UI v0.9 flat adjacency list)
// ---------------------------------------------------------------------------

export type DataBinding = { path: string }

export type BoundValue<T = string> = T | DataBinding

export function isBound(v: unknown): v is DataBinding {
  return typeof v === 'object' && v !== null && 'path' in v
}

export interface ComponentDescriptor {
  id: string
  component: string
  children?: string[] | TemplateDef
  [prop: string]: unknown
}

export interface TemplateDef {
  componentId: string
  path: string
}

// ---------------------------------------------------------------------------
// Surface – a single renderable context (form, dashboard, preview, …)
// ---------------------------------------------------------------------------

export interface Surface {
  id: string
  catalogId?: string
  root?: string
  components: Map<string, ComponentDescriptor>
  dataModel: Record<string, unknown>
  meta?: Record<string, unknown>
}

// ---------------------------------------------------------------------------
// Messages – agent → client (modelled after A2UI v0.9)
// ---------------------------------------------------------------------------

export interface CreateSurfaceMsg {
  type: 'createSurface'
  surfaceId: string
  catalogId?: string
}

export interface UpdateComponentsMsg {
  type: 'updateComponents'
  surfaceId: string
  components: ComponentDescriptor[]
  root?: string
}

export interface UpdateDataModelMsg {
  type: 'updateDataModel'
  surfaceId: string
  path: string
  value: unknown
}

export interface DeleteSurfaceMsg {
  type: 'deleteSurface'
  surfaceId: string
}

export type AgentMessage =
  | CreateSurfaceMsg
  | UpdateComponentsMsg
  | UpdateDataModelMsg
  | DeleteSurfaceMsg

// ---------------------------------------------------------------------------
// Actions – client → agent
// ---------------------------------------------------------------------------

export interface UserAction {
  name: string
  surfaceId: string
  context?: Record<string, unknown>
}

// ---------------------------------------------------------------------------
// Component registry
// ---------------------------------------------------------------------------

export interface RegisteredComponent {
  type: string
  component: VueComponent
  defaultProps?: Record<string, unknown>
}

// ---------------------------------------------------------------------------
// Theme
// ---------------------------------------------------------------------------

export type ThemeMode = 'light' | 'dark' | 'system'

export interface ThemeTokens {
  /** surface / background hierarchy */
  bgBase: string
  bgSurface: string
  bgElevated: string
  bgOverlay: string

  /** foreground */
  fgDefault: string
  fgMuted: string
  fgSubtle: string
  fgOnAccent: string

  /** accent */
  accent: string
  accentHover: string
  accentActive: string

  /** borders */
  border: string
  borderFocus: string

  /** status */
  success: string
  warning: string
  error: string
  info: string

  /** misc */
  shadow: string
  ring: string
  radius: string
  radiusLg: string
}

// ---------------------------------------------------------------------------
// User preferences (persisted to localStorage)
// ---------------------------------------------------------------------------

export interface UserPreferences {
  themeMode: ThemeMode
  uiDensity: 'compact' | 'normal' | 'comfortable'
  promptExpanded: boolean
  favoriteTools: string[]
  recentSurfaces: string[]
}
