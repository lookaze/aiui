# AIUI — Agent-Driven Modular UI System

A Vue 3 + Tailwind + TypeScript frontend toolkit for building declarative, agent-driven interfaces. Inspired by [A2UI](https://a2ui.org/) and [AG-UI](https://docs.ag-ui.com/), focused purely on the rendering and interaction layer.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 and use the prompt bar to load demos:

| Prompt | Description |
|--------|-------------|
| `gallery` | Full component gallery with all display + input types |
| `form` | Multi-field project intake form |
| `review` / `data` | Order review dashboard with data binding |
| `file` / `upload` | File upload + preview flow |
| `/help` | List all available scenarios |
| `/clear` | Remove all surfaces |

## Keyboard Shortcuts

- `/` — Focus prompt bar
- `Cmd+K` — Toggle prompt bar
- `Escape` — Pop surface / close prompt
- `Tab` — Navigate form fields

## Architecture

The system is built around a declarative component model where an agent sends JSON messages describing UI surfaces, and the client renders them using registered Vue components.

```
Agent Messages → Message Bus → Surfaces Store → ZStack → Vue Components
                                    ↑
                              Data Model (reactive, bidirectional)
```

### Key directories

- `src/core/` — Type system, component registry, theme engine, JSON pointer, message bus
- `src/shell/` — Shell layout, ZStack (3D layered surfaces), PromptBar, keyboard system
- `src/components/` — Full component catalog (layout, display, input, container)
- `src/stores/` — Pinia stores for surfaces/data model and user preferences
- `src/scenarios/` — Demo scenarios that generate declarative surface messages

## Tech Stack

- **Vue 3** — Composition API, `<script setup>`
- **Tailwind CSS 3** — Utility-first styling with CSS custom property theming
- **Pinia** — State management
- **Vite 4** — Build tooling
- **TypeScript** — Full type safety
