import type { AgentMessage, UserAction } from './types'

type MessageHandler = (msg: AgentMessage) => void
type ActionHandler = (action: UserAction) => void

class MessageBus {
  private messageHandlers: Set<MessageHandler> = new Set()
  private actionHandlers: Set<ActionHandler> = new Set()
  private queue: AgentMessage[] = []
  private processing = false

  onMessage(handler: MessageHandler): () => void {
    this.messageHandlers.add(handler)
    return () => this.messageHandlers.delete(handler)
  }

  onAction(handler: ActionHandler): () => void {
    this.actionHandlers.add(handler)
    return () => this.actionHandlers.delete(handler)
  }

  /** Send a single agent message immediately */
  send(msg: AgentMessage) {
    for (const h of this.messageHandlers) h(msg)
  }

  /** Queue messages and deliver them with realistic streaming delays */
  async stream(messages: AgentMessage[], delayMs = 60) {
    this.queue.push(...messages)
    if (this.processing) return
    this.processing = true
    while (this.queue.length) {
      const msg = this.queue.shift()!
      this.send(msg)
      if (delayMs > 0) await sleep(delayMs)
    }
    this.processing = false
  }

  /** Dispatch a user action (client → agent direction) */
  dispatch(action: UserAction) {
    for (const h of this.actionHandlers) h(action)
  }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

export const bus = new MessageBus()
