<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border overflow-hidden text-kn-text">
    <div class="p-4 border-b border-cinema-border flex items-center justify-between">
      <div>
        <h4 class="font-bold text-white text-sm">Port Forwarding & NAT Rules</h4>
        <p class="text-xs text-kn-muted mt-0.5">Atur pemetaan port publik ke port internal container</p>
      </div>
      <KnButton size="xs" variant="primary" label="+ Tambah Port" @click="$emit('add')" />
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left text-xs">
        <thead class="bg-cinema-surface text-kn-muted uppercase font-mono text-[10px]">
          <tr>
            <th class="p-3">Protokol</th>
            <th class="p-3">Port Publik</th>
            <th class="p-3">Port Internal</th>
            <th class="p-3">Alamat Forwarding</th>
            <th class="p-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-cinema-border font-mono">
          <tr v-for="(rule, idx) in rules" :key="idx" class="hover:bg-white/[0.02]">
            <td class="p-3">
              <span class="px-2 py-0.5 rounded bg-brand/10 text-brand-light text-[10px] font-bold">
                {{ rule.protocol || 'TCP' }}
              </span>
            </td>
            <td class="p-3 text-white font-bold">{{ rule.publicPort }}</td>
            <td class="p-3 text-kn-text-soft">{{ rule.privatePort }}</td>
            <td class="p-3 text-kn-muted text-[11px]">103.187.146.12:{{ rule.publicPort }} ➔ :{{ rule.privatePort }}</td>
            <td class="p-3 text-right">
              <button
                class="text-red-400 hover:text-red-300 transition-colors text-xs font-sans"
                @click="$emit('delete', rule)"
              >
                Hapus
              </button>
            </td>
          </tr>
          <tr v-if="rules.length === 0">
            <td colspan="5" class="p-6 text-center text-kn-muted font-sans">
              Belum ada aturan port forwarding yang dikonfigurasi.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import KnButton from '../elements/KnButton.vue'

defineProps({
  rules: {
    type: Array,
    default: () => [
      { protocol: 'TCP', publicPort: 22024, privatePort: 22 },
      { protocol: 'TCP', publicPort: 8080, privatePort: 80 },
      { protocol: 'TCP', publicPort: 3000, privatePort: 3000 }
    ]
  }
})

defineEmits(['add', 'delete'])
</script>
