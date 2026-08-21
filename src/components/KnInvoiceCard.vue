<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border p-6 text-kn-text space-y-6">
    <!-- Invoice Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cinema-border pb-5">
      <div>
        <div class="flex items-center gap-3">
          <span class="font-mono font-bold text-white text-lg tracking-wide">{{ invoiceNumber }}</span>
          <KnBadge
            :variant="statusVariant"
            :label="statusLabel"
            dot
            :pulse="status.toLowerCase() === 'unpaid'"
          />
        </div>
        <p class="text-xs text-kn-muted mt-1">Diterbitkan: {{ issueDate }} • Jatuh Tempo: {{ dueDate }}</p>
      </div>

      <div class="flex items-center gap-2">
        <KnButton v-if="status.toLowerCase() === 'unpaid'" size="sm" variant="gradient" label="Bayar Sekarang" glow @click="$emit('pay')" />
        <KnButton size="sm" variant="outline" label="Unduh PDF" @click="$emit('download-pdf')" />
      </div>
    </div>

    <!-- Line Items Table -->
    <div class="overflow-x-auto">
      <table class="w-full text-left text-xs">
        <thead class="bg-cinema-surface text-kn-muted uppercase font-mono text-[10px] tracking-wider">
          <tr>
            <th class="p-3 rounded-l-lg">Deskripsi Layanan</th>
            <th class="p-3 text-center">Durasi</th>
            <th class="p-3 text-right">Harga Satuan</th>
            <th class="p-3 text-right rounded-r-lg">Total</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-cinema-border/50 font-sans">
          <tr v-for="(item, idx) in items" :key="idx" class="hover:bg-white/[0.02]">
            <td class="p-3">
              <div class="font-semibold text-white">{{ item.name }}</div>
              <div class="text-[11px] text-kn-muted mt-0.5">{{ item.details }}</div>
            </td>
            <td class="p-3 text-center font-mono text-kn-text-soft">{{ item.duration || '1 Bulan' }}</td>
            <td class="p-3 text-right font-mono text-kn-text-soft">{{ formatIdr(item.price) }}</td>
            <td class="p-3 text-right font-mono font-semibold text-white">{{ formatIdr(item.total || item.price) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Summary Calculations -->
    <div class="border-t border-cinema-border pt-4 flex justify-end">
      <div class="w-full max-w-xs space-y-2 text-xs">
        <div class="flex justify-between text-kn-muted">
          <span>Subtotal</span>
          <span class="font-mono text-white">{{ formatIdr(subtotal) }}</span>
        </div>
        <div v-if="discount > 0" class="flex justify-between text-emerald-400">
          <span>Diskon Kupon</span>
          <span class="font-mono">- {{ formatIdr(discount) }}</span>
        </div>
        <div class="flex justify-between text-kn-muted">
          <span>PPN (11%)</span>
          <span class="font-mono text-white">{{ formatIdr(tax) }}</span>
        </div>
        <div class="flex justify-between text-sm font-bold border-t border-cinema-border pt-2 text-white">
          <span>Total Tagihan</span>
          <span class="font-mono text-brand-light text-base">{{ formatIdr(total) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import KnBadge from '../elements/KnBadge.vue'
import KnButton from '../elements/KnButton.vue'

const props = defineProps({
  invoiceNumber: { type: String, default: 'INV-202608-0492' },
  status: { type: String, default: 'unpaid' },
  issueDate: { type: String, default: '20 Agu 2026' },
  dueDate: { type: String, default: '23 Agu 2026' },
  items: {
    type: Array,
    default: () => [
      { name: 'LXC Starter Server (ID-Cyber)', details: '1 vCPU • 1GB RAM • 20GB NVMe • 100Mbps Port', duration: '1 Bulan', price: 25000, total: 25000 }
    ]
  },
  discount: { type: Number, default: 0 }
})

defineEmits(['pay', 'download-pdf'])

const formatIdr = (val) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val || 0)
}

const subtotal = computed(() => {
  return props.items.reduce((acc, it) => acc + (it.total || it.price || 0), 0)
})

const tax = computed(() => {
  const taxable = Math.max(0, subtotal.value - props.discount)
  return Math.round(taxable * 0.11)
})

const total = computed(() => {
  return Math.max(0, subtotal.value - props.discount) + tax.value
})

const statusVariant = computed(() => {
  const s = props.status.toLowerCase()
  if (s === 'paid' || s === 'lunas') return 'success'
  if (s === 'unpaid' || s === 'pending') return 'warning'
  if (s === 'overdue' || s === 'expired' || s === 'cancelled') return 'danger'
  return 'neutral'
})

const statusLabel = computed(() => {
  const s = props.status.toLowerCase()
  if (s === 'paid') return 'LUNAS'
  if (s === 'unpaid') return 'MENUNGGU PEMBAYARAN'
  if (s === 'overdue') return 'JATUH TEMPO'
  if (s === 'cancelled') return 'DIBATALKAN'
  return props.status.toUpperCase()
})
</script>
