<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import ZStack from './ZStack.vue'
import PromptBar from './PromptBar.vue'
import TopBar from './TopBar.vue'
import { useKeyboard } from './useKeyboard'
import { useSurfacesStore } from '../stores/surfaces'
import { bus } from '../core/bus'
import { initMockAgent, handlePrompt, handleCommand } from '../core/mock-agent'

const surfaces = useSurfacesStore()
const { onKeyDown } = useKeyboard()

let cleanups: (() => void)[] = []

onMounted(() => {
  const keyHandler = (e: KeyboardEvent) => onKeyDown(e)
  window.addEventListener('keydown', keyHandler)
  cleanups.push(() => window.removeEventListener('keydown', keyHandler))

  // Connect message bus to surfaces store
  const unsub = bus.onMessage((msg) => {
    if (msg.type === 'deleteSurface' && msg.surfaceId === '__all__') {
      for (const id of [...surfaces.surfaces.keys()]) {
        surfaces.deleteSurface(id)
      }
      return
    }
    surfaces.processMessage(msg)
  })
  cleanups.push(unsub)

  initMockAgent()
})

onUnmounted(() => cleanups.forEach((fn) => fn()))

function onSubmit(text: string) {
  handlePrompt(text)
}

function onCommand(cmd: string) {
  handleCommand(cmd)
}
</script>

<template>
  <div class="shell">
    <TopBar />
    <ZStack />
    <PromptBar @submit="onSubmit" @command="onCommand" />
  </div>
</template>

<style scoped>
.shell {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: var(--ai-bg-base);
  overflow: hidden;
}
</style>
