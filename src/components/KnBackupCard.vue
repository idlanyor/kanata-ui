<template>
  <div class="p-4 rounded-xl bg-cinema-surface border border-cinema-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-kn-text">
    <div class="flex items-center gap-3.5">
      <div class="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-base text-brand-light">
        <i class="fa-solid fa-box-archive"></i>
      </div>
      <div>
        <div class="flex items-center gap-2">
          <span class="font-bold text-white text-xs font-mono">{{ name }}</span>
          <span class="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-brand/10 text-brand-light">
            {{ backupType }}
          </span>
        </div>
        <p class="text-[11px] text-kn-muted mt-0.5 font-mono">
          Ukuran: {{ size }} • Dibuat: {{ createdAt }}
        </p>
      </div>
    </div>

    <div class="flex items-center gap-2 self-end sm:self-center">
      <KnButton size="xs" variant="outline" label="Restore" @click="$emit('restore')" />
      <KnButton size="xs" variant="ghost" label="Unduh" @click="$emit('download')" />
      <button
        class="text-red-400 hover:text-red-300 text-xs px-2 py-1 transition-colors"
        @click="$emit('delete')"
      >
        Hapus
      </button>
    </div>
  </div>
</template>

<script setup>
import KnButton from '../elements/KnButton.vue'

defineProps({
  name: { type: String, default: 'snap-autobackup-2026-08-20' },
  backupType: { type: String, default: 'Snapshot (ZFS)' },
  size: { type: String, default: '1.42 GB' },
  createdAt: { type: String, default: '20 Agu 2026, 03:00 WIB' }
})

defineEmits(['restore', 'download', 'delete'])
</script>
