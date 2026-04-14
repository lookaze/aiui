import type { AgentMessage, UserAction } from './types'
import { bus } from './bus'

/**
 * Mock agent that responds to user prompts with demo surfaces.
 * This simulates the agent side of the protocol for POC purposes.
 */

type ScenarioFn = () => AgentMessage[]

const scenarios: Map<string, ScenarioFn> = new Map()

export function registerScenario(name: string, fn: ScenarioFn) {
  scenarios.set(name.toLowerCase(), fn)
}

export function listScenarios(): string[] {
  return Array.from(scenarios.keys())
}

export function initMockAgent() {
  bus.onAction((action: UserAction) => {
    console.log('[MockAgent] action received:', action)
  })

  return {
    handlePrompt,
    handleCommand,
  }
}

export async function handlePrompt(text: string) {
  const lower = text.toLowerCase().trim()

  // Check if input matches a scenario name
  for (const [name, fn] of scenarios) {
    if (lower.includes(name)) {
      await bus.stream(fn(), 40)
      return
    }
  }

  // Default: show a simple text response surface
  const sid = `response-${Date.now()}`
  await bus.stream([
    {
      type: 'createSurface',
      surfaceId: sid,
    },
    {
      type: 'updateComponents',
      surfaceId: sid,
      root: 'root',
      components: [
        {
          id: 'root',
          component: 'Column',
          children: ['resp-text'],
          gap: '1rem',
        },
        {
          id: 'resp-text',
          component: 'Text',
          text: `You said: "${text}". Try typing a scenario name: ${listScenarios().join(', ')}`,
          variant: 'body',
        },
      ],
    },
  ], 30)
}

export function handleCommand(cmd: string) {
  const [name, ...args] = cmd.split(/\s+/)
  const lower = name.toLowerCase()

  if (lower === 'list' || lower === 'help') {
    const scenarioNames = listScenarios()
    handlePrompt(`Available scenarios: ${scenarioNames.join(', ')}`)
    return
  }

  if (lower === 'clear') {
    bus.send({ type: 'deleteSurface', surfaceId: '__all__' })
    return
  }

  // Try to run a scenario by name
  const scenarioFn = scenarios.get(lower)
  if (scenarioFn) {
    bus.stream(scenarioFn(), 40)
    return
  }

  handlePrompt(`Unknown command: ${name}. Type /help to see available commands.`)
}
