<template>
  <div class="rounded-2xl border border-cinema-border bg-[#0a0a0d] overflow-hidden shadow-2xl font-mono text-xs flex flex-col">
    <!-- Top Bar -->
    <div class="h-10 bg-cinema-surface/90 border-b border-cinema-border px-4 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer"></div>
        <div class="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 cursor-pointer"></div>
        <div class="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 cursor-pointer"></div>
        <span class="ml-2 text-kn-muted font-sans text-xs flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          {{ title }}
        </span>
      </div>

      <div class="flex items-center gap-2">
        <span class="text-[10px] text-kn-muted px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono">
          {{ status }}
        </span>
        <button
          v-if="copyable"
          class="text-kn-muted hover:text-white transition-colors p-1"
          title="Copy output"
          @click="handleCopy"
        >
          <span v-if="copied" class="text-emerald-400 text-[10px]">Copied!</span>
          <span v-else class="text-[10px]">Copy</span>
        </button>
      </div>
    </div>

    <!-- Terminal Body -->
    <div class="p-4 space-y-1 overflow-x-auto text-kn-text" :style="{ minHeight: `${height}px` }">
      <slot>
        <div v-for="(line, idx) in defaultLines" :key="idx" class="flex gap-2">
          <span class="text-kn-muted select-none">$</span>
          <span :class="line.class || 'text-zinc-300'">{{ line.text }}</span>
        </div>
      </slot>
      <div v-if="showPrompt" class="flex items-center gap-2 pt-1">
        <span class="text-brand font-bold">root@ireng-cloud:~#</span>
        <span class="w-2 h-4 bg-brand animate-pulse inline-block"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: { type: String, default: 'terminal — ws-console' },
  status: { type: String, default: 'connected (pty0)' },
  height: { type: Number, default: 220 },
  copyable: { type: Boolean, default: true },
  showPrompt: { type: Boolean, default: true },
  lines: {
    type: Array,
    default: () => []
  }
})

const copied = ref(false)

const defaultLines = props.lines.length > 0 ? props.lines : [
  { text: 'ssh -i ~/.ssh/id_rsa root@103.187.146.12', class: 'text-brand-light' },
  { text: 'Linux ireng-lxc-node 6.8.0-45-generic #45-Ubuntu SMP x86_64', class: 'text-kn-muted' },
  { text: 'System load: 0.12, 0.08, 0.02 | Memory usage: 1.2G / 4.0G', class: 'text-emerald-400' },
  { text: 'Proxmox Container ID 104 initialized successfully.', class: 'text-zinc-300' }
]

const handleCopy = () => {
  const text = defaultLines.map(l => l.text).join('\n')
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
}
</script>
