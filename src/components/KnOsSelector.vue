<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between">
      <label class="text-xs font-semibold text-white uppercase tracking-wider">Pilih Template OS / Container</label>
      <span class="text-xs text-kn-muted">{{ templates.length }} Pilihan Tersedia</span>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      <div
        v-for="tpl in templates"
        :key="tpl.id"
        :class="[
          'p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center text-center gap-2 select-none',
          modelValue === tpl.id
            ? 'border-brand bg-brand/10 shadow-kn-glow'
            : 'border-cinema-border bg-cinema-surface hover:border-zinc-700'
        ]"
        @click="$emit('update:modelValue', tpl.id)"
      >
        <div class="text-2xl h-8 flex items-center justify-center">
          <i v-if="tpl.icon && (tpl.icon.includes('fa-') || tpl.icon.includes('fa '))" :class="tpl.icon"></i>
          <span v-else-if="tpl.icon">{{ tpl.icon }}</span>
          <i v-else class="fa-brands fa-linux text-brand-light"></i>
        </div>
        <div>
          <div class="font-bold text-white text-xs">{{ tpl.name }}</div>
          <div class="text-[10px] text-kn-muted font-mono mt-0.5">{{ tpl.version }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: 'ubuntu-24' },
  templates: {
    type: Array,
    default: () => [
      { id: 'ubuntu-24', name: 'Ubuntu', version: '24.04 LTS (Noble)', icon: 'fa-brands fa-ubuntu text-orange-500' },
      { id: 'debian-12', name: 'Debian', version: '12 (Bookworm)', icon: 'fa-brands fa-debian text-red-500' },
      { id: 'alpine-320', name: 'Alpine Linux', version: '3.20 (Minimal)', icon: 'fa-brands fa-linux text-cyan-400' },
      { id: 'almalinux-9', name: 'AlmaLinux', version: '9.4 (RHEL)', icon: 'fa-solid fa-server text-blue-400' },
      { id: 'nodejs-22', name: 'Node.js LTS', version: 'v22 + Docker', icon: 'fa-brands fa-node-js text-emerald-400' },
      { id: 'python-312', name: 'Python App', version: 'v3.12 + FastAPI', icon: 'fa-brands fa-python text-yellow-400' },
      { id: 'golang-123', name: 'Golang Alpine', version: 'v1.23 High Perf', icon: 'fa-brands fa-golang text-cyan-300' },
      { id: 'rust-180', name: 'Rust Nightly', version: 'v1.80 Container', icon: 'fa-brands fa-rust text-amber-500' }
    ]
  }
})

defineEmits(['update:modelValue'])
</script>
