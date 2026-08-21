<template>
  <div class="space-y-6 text-kn-text">
    <div>
      <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/10 text-brand-light border border-brand/20">Documentation</span>
      <h2 class="text-2xl font-bold text-white mt-2">Panduan Integrasi & AI Developer Guide</h2>
      <p class="text-sm text-kn-text-soft mt-1">Panduan lengkap pemakaian Kanata-UI pada seluruh modul frontend Ireng untuk developer dan AI agent.</p>
    </div>

    <KnCard title="1. Import Komponen (Tree-Shakeable)">
      <div class="space-y-2">
        <p class="text-xs text-kn-text-soft">Import komponen langsung dari package kanata-ui:</p>
        <pre class="bg-cinema-surface p-4 rounded-xl text-xs font-mono text-brand-light overflow-x-auto border border-cinema-border">
import {
  KnButton,
  KnServerCard,
  KnResourceGauge,
  KnInvoiceCard,
  KnTopUpPresets,
  KnEnvEditor,
  KnDangerZone,
  KnActivityTimeline,
  KnNodeCard,
  KnPortForwardingTable,
  KnDomainMapping,
  KnBackupCard,
  KnOsSelector,
  KnOtpInput,
  KnPaymentMethodCard,
  KnPricingCard,
  KnWhatsAppDeviceCard,
  KnTerminalPreview,
  KnCodeBox,
  KnBottomNav
} from '../kanata-ui/src'
        </pre>
      </div>
    </KnCard>

    <KnCard title="2. Sinkronisasi CSS Variables Tema">
      <div class="space-y-2">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border border-cinema-border rounded-lg overflow-hidden">
            <thead class="bg-cinema-surface text-kn-muted">
              <tr>
                <th class="p-2.5 border-b border-cinema-border">CSS Variable</th>
                <th class="p-2.5 border-b border-cinema-border">Deskripsi</th>
                <th class="p-2.5 border-b border-cinema-border">Default Nilai</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-cinema-border font-mono text-[11px]">
              <tr>
                <td class="p-2.5 text-brand-light">--theme-brand-500</td>
                <td class="p-2.5 font-sans text-kn-text">Warna primer tema aktif</td>
                <td class="p-2.5 text-kn-muted">#8b5cf6</td>
              </tr>
              <tr>
                <td class="p-2.5 text-brand-light">--theme-secondary</td>
                <td class="p-2.5 font-sans text-kn-text">Warna aksen duotone sekunder</td>
                <td class="p-2.5 text-kn-muted">#d946ef</td>
              </tr>
              <tr>
                <td class="p-2.5 text-brand-light">--kn-bg / --kn-surface</td>
                <td class="p-2.5 font-sans text-kn-text">Surface background gelap</td>
                <td class="p-2.5 text-kn-muted">#050505 / #101012</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </KnCard>
  </div>
</template>

<script setup>
import KnCard from '../../components/KnCard.vue'
</script>
