<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border p-5 text-kn-text space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h4 class="font-bold text-white text-sm">Domain & Reverse Proxy Mapping</h4>
        <p class="text-xs text-kn-muted mt-0.5">Hubungkan domain kustom dengan SSL otomatis via Caddy/Cloudflare</p>
      </div>
      <KnButton size="xs" variant="primary" label="+ Tambah Domain" @click="$emit('add')" />
    </div>

    <div class="space-y-3">
      <div
        v-for="(domain, idx) in domains"
        :key="idx"
        class="p-3.5 rounded-xl bg-cinema-surface border border-cinema-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sm">
            <i class="fa-solid fa-globe text-brand-light"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold text-white text-xs">{{ domain.hostname }}</span>
              <KnBadge
                :variant="domain.sslActive ? 'success' : 'warning'"
                :label="domain.sslActive ? 'SSL Aktif' : 'Menunggu SSL'"
                dot
              />
            </div>
            <p class="text-[11px] text-kn-muted mt-0.5 font-mono">
              Target: 127.0.0.1:{{ domain.targetPort }} • Node IP: {{ domain.nodeIp || '103.187.146.12' }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2 self-end sm:self-center">
          <KnButton size="xs" variant="outline" label="Cek DNS" @click="$emit('check-dns', domain)" />
          <button
            class="text-red-400 hover:text-red-300 text-xs px-2 py-1 transition-colors"
            @click="$emit('delete', domain)"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import KnBadge from '../elements/KnBadge.vue'
import KnButton from '../elements/KnButton.vue'

defineProps({
  domains: {
    type: Array,
    default: () => [
      { hostname: 'api.myproject.id', targetPort: 3000, sslActive: true, nodeIp: '103.187.146.12' },
      { hostname: 'dashboard.myproject.id', targetPort: 8080, sslActive: false, nodeIp: '103.187.146.12' }
    ]
  }
})

defineEmits(['add', 'check-dns', 'delete'])
</script>
