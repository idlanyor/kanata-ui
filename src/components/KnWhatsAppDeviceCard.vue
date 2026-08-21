<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border p-5 text-kn-text space-y-4">
    <!-- Header: Session ID & Status -->
    <div class="flex items-start justify-between gap-3">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl">
          <i class="fa-brands fa-whatsapp"></i>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h4 class="font-bold text-white text-sm font-mono">{{ sessionId }}</h4>
            <span v-if="phone" class="text-[11px] font-mono text-kn-muted">({{ phone }})</span>
          </div>
          <p class="text-xs text-kn-muted mt-0.5">{{ pushName || 'Sesi WhatsApp API' }}</p>
        </div>
      </div>

      <KnBadge
        :variant="statusVariant"
        :label="status"
        dot
        :pulse="status.toLowerCase() === 'connected'"
      />
    </div>

    <!-- Metadata Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] py-2 border-y border-cinema-border/60 font-mono">
      <div class="bg-cinema-surface p-2.5 rounded-lg">
        <span class="text-kn-muted block font-sans text-[10px]">Pesan Terkirim</span>
        <span class="text-white font-bold">{{ messagesSent }}</span>
      </div>
      <div class="bg-cinema-surface p-2.5 rounded-lg">
        <span class="text-kn-muted block font-sans text-[10px]">Webhook URL</span>
        <span class="text-brand-light truncate block">{{ webhookUrl ? 'Terkoneksi' : 'Belum Diatur' }}</span>
      </div>
      <div class="bg-cinema-surface p-2.5 rounded-lg col-span-2 sm:col-span-1">
        <span class="text-kn-muted block font-sans text-[10px]">Masa Aktif</span>
        <span class="text-emerald-400">{{ expiresAt }}</span>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex items-center justify-between gap-2 pt-1">
      <div class="flex items-center gap-2">
        <KnButton
          v-if="status.toLowerCase() !== 'connected'"
          size="xs"
          variant="gradient"
          label="Scan QR Code"
          glow
          @click="$emit('scan-qr')"
        />
        <KnButton
          size="xs"
          variant="outline"
          label="Kirim Pesan Uji"
          @click="$emit('test-message')"
        />
      </div>

      <button
        class="text-red-400 hover:text-red-300 text-xs transition-colors"
        @click="$emit('disconnect')"
      >
        Logout Sesi
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import KnBadge from '../elements/KnBadge.vue'
import KnButton from '../elements/KnButton.vue'

const props = defineProps({
  sessionId: { type: String, default: 'kanata-session-01' },
  phone: { type: String, default: '+62 812-3456-7890' },
  pushName: { type: String, default: 'Ireng Notification Bot' },
  status: { type: String, default: 'connected' },
  messagesSent: { type: Number, default: 1240 },
  webhookUrl: { type: String, default: 'https://api.domain.com/webhook' },
  expiresAt: { type: String, default: '30 Hari' }
})

defineEmits(['scan-qr', 'test-message', 'disconnect'])

const statusVariant = computed(() => {
  const s = props.status.toLowerCase()
  if (s === 'connected' || s === 'paired') return 'success'
  if (s === 'connecting' || s === 'scanning') return 'warning'
  return 'danger'
})
</script>
