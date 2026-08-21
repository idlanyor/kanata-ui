<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border p-5 text-kn-text space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h4 class="font-bold text-white text-sm">Aktivitas & Log Audit</h4>
        <p class="text-xs text-kn-muted mt-0.5">Riwayat event sistem, eksekusi perintah, dan transaksi terbaru</p>
      </div>
      <KnButton size="xs" variant="ghost" label="Lihat Semua" @click="$emit('view-all')" />
    </div>

    <div class="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-cinema-border">
      <div
        v-for="(item, idx) in items"
        :key="idx"
        class="relative flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
      >
        <!-- Timeline Marker -->
        <div
          :class="[
            'absolute -left-[29px] top-0.5 w-4 h-4 rounded-full border-2 border-cinema-card flex items-center justify-center text-[8px]',
            getMarkerColor(item.type)
          ]"
        ></div>

        <div>
          <span class="font-semibold text-white">{{ item.title }}</span>
          <p class="text-[11px] text-kn-muted mt-0.5">{{ item.description }}</p>
        </div>

        <span class="text-[10px] font-mono text-kn-muted sm:self-start shrink-0">
          {{ item.timestamp }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [
      { title: 'Server Started', description: 'Instance lxc-prod-web-01 dinyalakan oleh root', timestamp: '2 menit yang lalu', type: 'success' },
      { title: 'Invoice #8821 Terbayar', description: 'Pembayaran QRIS Rp 50.000 terverifikasi otomatis', timestamp: '15 menit yang lalu', type: 'info' },
      { title: 'ZFS Snapshot Created', description: 'Snapshot otomatis snap-daily-001 berhasil disimpan', timestamp: '3 jam yang lalu', type: 'neutral' },
      { title: 'Port Forwarding Ditambahkan', description: 'Port 8080 ➔ 80 dialokasikan pada IP publik', timestamp: 'Kemarin, 14:20 WIB', type: 'brand' }
    ]
  }
})

defineEmits(['view-all'])

const getMarkerColor = (type) => {
  if (type === 'success') return 'bg-emerald-500 text-white'
  if (type === 'danger') return 'bg-red-500 text-white'
  if (type === 'warning') return 'bg-amber-500 text-white'
  if (type === 'brand') return 'bg-brand text-white'
  return 'bg-zinc-500 text-white'
}
</script>
