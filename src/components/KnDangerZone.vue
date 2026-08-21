<template>
  <div class="rounded-2xl border border-red-500/30 bg-red-950/10 p-5 text-kn-text space-y-4">
    <div class="flex items-center gap-3">
      <div class="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center text-base">
        <i class="fa-solid fa-triangle-exclamation"></i>
      </div>
      <div>
        <h4 class="font-bold text-red-300 text-sm">Zona Berbahaya (Danger Zone)</h4>
        <p class="text-xs text-kn-muted mt-0.5">Tindakan berikut bersifat destruktif dan tidak dapat dibatalkan</p>
      </div>
    </div>

    <div class="divide-y divide-red-500/15 border-y border-red-500/15">
      <!-- Rebuild Action -->
      <div class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div class="font-semibold text-white text-xs">Rebuild / Reinstall Server OS</div>
          <p class="text-[11px] text-kn-muted mt-0.5">Seluruh data pada disk akan diformat ulang sesuai template OS yang dipilih.</p>
        </div>
        <KnButton size="xs" variant="outline" class="border-red-500/40 text-red-300 hover:bg-red-500/10" label="Rebuild Server" @click="$emit('rebuild')" />
      </div>

      <!-- Delete Action -->
      <div class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div class="font-semibold text-red-400 text-xs">Hapus Server Permanen</div>
          <p class="text-[11px] text-kn-muted mt-0.5">Instance Proxmox/Docker akan dihancurkan seketika, IP dialokasikan ulang.</p>
        </div>
        <KnButton size="xs" variant="danger" label="Hapus Instance" @click="$emit('destroy')" />
      </div>
    </div>
  </div>
</template>

<script setup>
import KnButton from '../elements/KnButton.vue'

defineEmits(['rebuild', 'destroy'])
</script>
