<template>
  <div class="space-y-8 text-kn-text">
    <div>
      <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/10 text-brand-light border border-brand/20">Primitives</span>
      <h2 class="text-2xl font-bold text-white mt-2">Buttons, Badges & Form Elements</h2>
      <p class="text-sm text-kn-text-soft mt-1">Komponen atomic terkecil untuk form, aksi, indikator status, dan tombol.</p>
    </div>

    <KnCard title="KnButton" subtitle="Variasi tombol, ukuran, efek glow, dan status loading">
      <div class="space-y-6">
        <div>
          <h4 class="text-xs uppercase tracking-wider text-kn-muted font-bold mb-3">Variants</h4>
          <div class="flex flex-wrap items-center gap-3">
            <KnButton variant="primary" label="Primary" />
            <KnButton variant="gradient" label="Gradient Glow" glow />
            <KnButton variant="secondary" label="Secondary" />
            <KnButton variant="outline" label="Outline" />
            <KnButton variant="ghost" label="Ghost" />
            <KnButton variant="danger" label="Danger" />
            <KnButton variant="glass" label="Glass" />
          </div>
        </div>

        <div>
          <h4 class="text-xs uppercase tracking-wider text-kn-muted font-bold mb-3">Sizes & States</h4>
          <div class="flex flex-wrap items-center gap-3">
            <KnButton size="xs" label="Extra Small (xs)" />
            <KnButton size="sm" label="Small (sm)" />
            <KnButton size="md" label="Medium (md)" />
            <KnButton size="lg" label="Large (lg)" />
            <KnButton size="md" label="Loading" loading />
            <KnButton size="md" label="Disabled" disabled />
          </div>
        </div>
      </div>
    </KnCard>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <KnCard title="KnInput & Form Controls" subtitle="Input teks dengan prefix, suffix, clearable, dan validasi error">
        <div class="space-y-4">
          <KnInput
            v-model="sampleInput1"
            label="Server Hostname"
            placeholder="misal: vps-us-east-01"
            hint="Gunakan format alfanumerik huruf kecil"
            clearable
          />
          <KnInput
            v-model="sampleInput2"
            label="API Secret Key"
            type="password"
            placeholder="••••••••••••••••"
            required
          />
          <KnInput
            modelValue="192.168.1.999"
            label="IP Address Forwarding"
            error="Format alamat IPv4 tidak valid"
          />
        </div>
      </KnCard>

      <KnCard title="2FA OTP / PIN Input & Indicators" subtitle="KnOtpInput, KnBadge, KnSwitch, KnAvatar, KnKbd">
        <div class="space-y-6">
          <div>
            <h4 class="text-xs uppercase tracking-wider text-kn-muted font-bold mb-2">KnOtpInput (2FA Verification)</h4>
            <KnOtpInput v-model="sampleOtp" :length="6" />
            <p class="text-[11px] text-center text-kn-muted mt-2">Kode OTP Terisi: <span class="font-mono text-brand-light">{{ sampleOtp || '(kosong)' }}</span></p>
          </div>

          <div class="flex flex-wrap items-center gap-6 pt-2 border-t border-cinema-border">
            <KnSwitch v-model="switchVal1" label="Auto Renew Server" />
            <KnSwitch v-model="switchVal2" label="Enable IPv6" size="sm" />
            <KnCheckbox v-model="checkVal1" label="Snapshot Otomatis" />
          </div>

          <div>
            <h4 class="text-xs uppercase tracking-wider text-kn-muted font-bold mb-2">Live Pulse Badges</h4>
            <div class="flex flex-wrap items-center gap-2">
              <KnBadge variant="brand" label="Running" dot pulse />
              <KnBadge variant="success" label="Active" dot />
              <KnBadge variant="warning" label="High Load" dot pulse />
              <KnBadge variant="danger" label="Suspended" dot />
              <KnBadge variant="neutral" label="Offline" />
              <KnBadge variant="fuchsia" label="Pro Tier" />
            </div>
          </div>
        </div>
      </KnCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import KnCard from '../../components/KnCard.vue'
import KnButton from '../../elements/KnButton.vue'
import KnInput from '../../elements/KnInput.vue'
import KnBadge from '../../elements/KnBadge.vue'
import KnSwitch from '../../elements/KnSwitch.vue'
import KnCheckbox from '../../elements/KnCheckbox.vue'
import KnOtpInput from '../../elements/KnOtpInput.vue'

const sampleInput1 = ref('')
const sampleInput2 = ref('')
const sampleOtp = ref('948210')
const switchVal1 = ref(true)
const switchVal2 = ref(false)
const checkVal1 = ref(true)
</script>
