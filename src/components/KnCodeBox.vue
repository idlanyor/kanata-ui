<template>
  <div class="rounded-xl border border-cinema-border bg-cinema-surface/80 overflow-hidden font-mono text-xs">
    <div v-if="title || copyable" class="px-3.5 py-2 bg-white/[0.02] border-b border-cinema-border flex items-center justify-between">
      <span class="text-[11px] font-sans font-medium text-kn-muted flex items-center gap-1.5">
        <span v-if="language" class="text-[10px] uppercase px-1.5 py-0.5 rounded bg-white/5 text-brand-light font-mono">{{ language }}</span>
        {{ title }}
      </span>

      <button
        v-if="copyable"
        class="text-[11px] text-kn-muted hover:text-white transition-colors flex items-center gap-1 font-sans"
        @click="copyContent"
      >
        <span v-if="copied" class="text-emerald-400 font-semibold flex items-center gap-1">
          <i class="fa-solid fa-check"></i> Tersalin
        </span>
        <span v-else class="flex items-center gap-1">
          <i class="fa-regular fa-copy"></i> Salin
        </span>
      </button>
    </div>

    <div class="p-3.5 overflow-x-auto text-zinc-300">
      <div v-if="secret && !revealed" class="flex items-center justify-between">
        <span class="tracking-widest text-kn-muted">••••••••••••••••••••••••••••••••</span>
        <button class="text-xs text-brand font-sans hover:underline ml-2 flex items-center gap-1" @click="revealed = true">
          <i class="fa-solid fa-eye"></i> Tampilkan
        </button>
      </div>
      <div v-else class="flex items-start justify-between gap-2">
        <pre class="font-mono whitespace-pre-wrap break-all">{{ content }}</pre>
        <button v-if="secret" class="text-xs text-kn-muted font-sans hover:text-white shrink-0 ml-2 flex items-center gap-1" @click="revealed = false">
          <i class="fa-solid fa-eye-slash"></i> Sembunyikan
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: { type: String, default: '' },
  content: { type: String, required: true },
  language: { type: String, default: '' },
  copyable: { type: Boolean, default: true },
  secret: { type: Boolean, default: false }
})

const copied = ref(false)
const revealed = ref(!props.secret)

const copyContent = () => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(props.content)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
}
</script>
