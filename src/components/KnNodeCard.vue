<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border p-5 text-kn-text space-y-4">
    <div class="flex items-start justify-between gap-3">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-light text-base">
          <i class="fa-solid fa-server"></i>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h4 class="font-bold text-white text-sm font-mono">{{ nodeName }}</h4>
            <span class="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-brand/10 text-brand-light">
              {{ cluster }}
            </span>
          </div>
          <p class="text-[11px] text-kn-muted mt-0.5">{{ cpuModel }}</p>
        </div>
      </div>

      <KnBadge
        :variant="statusVariant"
        :label="status"
        dot
        :pulse="status.toLowerCase() === 'online'"
      />
    </div>

    <!-- Node Metrics 3-Col -->
    <div class="grid grid-cols-3 gap-2 text-center text-xs font-mono py-2 border-y border-cinema-border/60">
      <div class="p-2 rounded-lg bg-cinema-surface">
        <span class="text-kn-muted block font-sans text-[10px]">CPU Load</span>
        <span class="text-white font-bold">{{ cpuLoad }}%</span>
      </div>
      <div class="p-2 rounded-lg bg-cinema-surface">
        <span class="text-kn-muted block font-sans text-[10px]">RAM Terpakai</span>
        <span class="text-white font-bold">{{ memoryText }}</span>
      </div>
      <div class="p-2 rounded-lg bg-cinema-surface">
        <span class="text-kn-muted block font-sans text-[10px]">Uptime</span>
        <span class="text-emerald-400 font-bold">{{ uptime }}</span>
      </div>
    </div>

    <!-- Footer Stats -->
    <div class="flex items-center justify-between text-[11px] text-kn-muted pt-1">
      <span>{{ activeContainers }} Containers Aktif</span>
      <span class="text-kn-text-soft">Suhu: {{ temperature }}°C</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import KnBadge from '../elements/KnBadge.vue'

const props = defineProps({
  nodeName: { type: String, default: 'pve-node-sg-01' },
  cluster: { type: String, default: 'Proxmox Cluster A' },
  cpuModel: { type: String, default: 'AMD EPYC 7763 64-Core' },
  status: { type: String, default: 'online' },
  cpuLoad: { type: Number, default: 28 },
  memoryText: { type: String, default: '142GB / 256GB' },
  uptime: { type: String, default: '89d 14h' },
  activeContainers: { type: Number, default: 42 },
  temperature: { type: Number, default: 41 }
})

const statusVariant = computed(() => {
  return props.status.toLowerCase() === 'online' ? 'success' : 'danger'
})
</script>
