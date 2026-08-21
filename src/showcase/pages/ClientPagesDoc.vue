<template>
  <div class="space-y-12 text-kn-text">
    <!-- Section Header -->
    <div class="border-b border-cinema-border pb-6">
      <div class="flex items-center gap-2">
        <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/10 text-brand-light border border-brand/20">
          Page Anatomy Breakdown
        </span>
        <span class="text-xs text-kn-muted font-mono">• Client Dashboard Area</span>
      </div>
      <h2 class="text-2xl font-bold text-white mt-2">Bedah UI: Halaman Client Area</h2>
      <p class="text-sm text-kn-text-soft mt-1">
        Dokumentasi komprehensif struktur, komponen, state data, dan alur kerja untuk Dashboard Overview, LXC/KVM Compute, Docker App Server, WhatsApp Gateway, Invoicing, Tiket Bantuan, dan Keamanan Akun.
      </p>
    </div>

    <!-- Page Selector Pills -->
    <div class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
      <button
        v-for="tab in subTabs"
        :key="tab.id"
        :class="[
          'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all select-none whitespace-nowrap flex items-center gap-2',
          activeSubTab === tab.id
            ? 'bg-brand text-white shadow-kn-glow'
            : 'bg-cinema-surface border border-cinema-border text-kn-text-soft hover:text-white hover:border-zinc-700'
        ]"
        @click="activeSubTab = tab.id"
      >
        <i :class="tab.icon"></i>
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <!-- 1. DASHBOARD OVERVIEW -->
    <div v-if="activeSubTab === 'overview'" class="space-y-8">
      <KnCard title="1. Client Dashboard Overview (`/client/overview` - Overview.vue)" subtitle="Pusat kontrol ringkasan akun, metrik penggunaan server, saldo, dan aksi cepat">
        <div class="space-y-6 text-xs">
          <!-- Stats Cards Grid Preview -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KnStatsCard
              label="Total Server Aktif"
              value="4 Instance"
              trend="3 LXC • 1 KVM"
              trendLabel="Semua Berjalan Normal"
              :trendIsPositive="true"
            />
            <KnStatsCard
              label="Saldo Akun"
              value="Rp 150.000"
              trend="Auto-Renew ON"
              trendLabel="Cukup untuk 2 bln"
              :trendIsPositive="true"
            />
            <KnStatsCard
              label="Tagihan Mendatang"
              value="1 Invoice"
              trend="Rp 35.000"
              trendLabel="Jatuh tempo 3 hari"
              :trendIsPositive="false"
            />
            <KnStatsCard
              label="Tiket Bantuan Aktif"
              value="0 Tiket"
              trend="Semua Selesai"
              trendLabel="Tidak ada antrean"
              :trendIsPositive="true"
            />
          </div>

          <!-- Quick Actions & Active Servers Preview -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 space-y-4">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-white text-sm">Server Anda yang Sedang Berjalan</h4>
                <a href="#" class="text-brand text-xs hover:underline">Kelola Semua ➔</a>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <KnServerCard
                  name="lxc-web-production"
                  serverType="LXC"
                  status="running"
                  ip="103.187.146.12"
                  location="ID - Jakarta"
                  :cpu="28"
                  :ram="45"
                  ramText="1.8 GB / 4.0 GB"
                />
                <KnServerCard
                  name="kvm-database-cluster"
                  serverType="KVM"
                  status="running"
                  ip="103.187.146.40"
                  location="SG - Equinix"
                  :cpu="64"
                  :ram="72"
                  ramText="5.8 GB / 8.0 GB"
                />
              </div>
            </div>

            <!-- Activity Feed -->
            <div class="space-y-4">
              <h4 class="font-bold text-white text-sm">Riwayat Aktivitas</h4>
              <KnActivityTimeline :items="sampleActivities" />
            </div>
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 2. LXC / KVM SERVER MANAGEMENT -->
    <div v-if="activeSubTab === 'compute'" class="space-y-8">
      <KnCard title="2. Manajemen Server LXC & KVM (`/client/lxc/:id` & `/client/kvm/:id`)" subtitle="Kontrol lifecycle VPS: Power, Web Terminal Console, Port Forwarding, Domain Reverse Proxy, Backup Snapshot">
        <div class="space-y-6 text-xs">
          <!-- Server Detail Action Bar Mockup -->
          <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-4">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="text-lg font-bold text-white">lxc-api-backend-prod</h3>
                  <KnBadge variant="success" label="Online" dot pulse />
                  <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-kn-text-soft">LXC Container #104</span>
                </div>
                <p class="text-xs text-kn-muted font-mono mt-1">
                  IPv4: <span class="text-white">103.187.146.12</span> • Node: <span class="text-white">pve-id-cyber01</span> • OS: <span class="text-white">Ubuntu 24.04 LTS</span>
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <KnButton size="sm" variant="secondary" label="Reboot">
                  <template #prefix><i class="fa-solid fa-rotate mr-1"></i></template>
                </KnButton>
                <KnButton size="sm" variant="danger" label="Stop">
                  <template #prefix><i class="fa-solid fa-power-off mr-1"></i></template>
                </KnButton>
                <KnButton size="sm" variant="gradient" label="Web Terminal" glow>
                  <template #prefix><i class="fa-solid fa-terminal mr-1"></i></template>
                </KnButton>
              </div>
            </div>
          </div>

          <!-- Gauges Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KnResourceGauge label="vCPU Core Load" :value="38" valueText="38%" :percent="38" subtext="2 Core AMD EPYC" variant="auto" />
            <KnResourceGauge label="Memory (RAM)" :value="52" valueText="2.1 GB" :percent="52" max="4.0 GB" subtext="DDR4 ECC Reg" variant="auto" />
            <KnResourceGauge label="Disk Storage" :value="40" valueText="20 GB" :percent="40" max="50 GB" subtext="NVMe Gen4 RAID10" variant="brand" />
            <KnResourceGauge label="Bandwidth Out" :value="22" valueText="2.2 TB" :percent="22" max="10 TB" subtext="Port 1 Gbps" variant="fuchsia" />
          </div>

          <!-- Port Forwarding & Domain Table -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <KnPortForwardingTable />
            <KnDomainMapping />
          </div>

          <!-- Backups & Danger Zone -->
          <div class="space-y-4">
            <h4 class="font-bold text-white text-sm">Backup Snapshot & Proteksi Server</h4>
            <div class="space-y-3">
              <KnBackupCard name="snap-daily-autobackup-01" size="1.42 GB" createdAt="20 Agu 2026, 03:00 WIB" />
            </div>
            <KnDangerZone />
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 3. DOCKER APP SERVERS -->
    <div v-if="activeSubTab === 'apps'" class="space-y-8">
      <KnCard title="3. Docker App Containers (`/client/app/:id` - AppDetail.vue)" subtitle="Manajemen container aplikasi berbasis Pterodactyl Eggs: Git Deployments, Env Editor, Logs">
        <div class="space-y-6 text-xs">
          <!-- Env Editor & Deployments Preview -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <KnEnvEditor />
            
            <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-4">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-white text-sm">Deployment & Git Releases</h4>
                <KnButton size="xs" variant="primary" label="Redeploy Container" />
              </div>
              <div class="space-y-2.5">
                <div class="p-3 rounded-xl bg-cinema-card border border-cinema-border flex items-center justify-between">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="font-mono font-bold text-white text-xs">commit #9ab4f2</span>
                      <KnBadge variant="success" label="Active Release" dot />
                    </div>
                    <p class="text-[11px] text-kn-muted mt-0.5">feat: add whatsapp notification dispatch</p>
                  </div>
                  <span class="text-[10px] text-kn-muted font-mono">10 menit lalu</span>
                </div>
                <div class="p-3 rounded-xl bg-cinema-card border border-cinema-border flex items-center justify-between opacity-60">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="font-mono font-bold text-white text-xs">commit #104fe8</span>
                      <KnBadge variant="neutral" label="Previous" />
                    </div>
                    <p class="text-[11px] text-kn-muted mt-0.5">fix: port allocation race condition</p>
                  </div>
                  <span class="text-[10px] text-kn-muted font-mono">Kemarin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 4. WHATSAPP GATEWAY -->
    <div v-if="activeSubTab === 'whatsapp'" class="space-y-8">
      <KnCard title="4. WhatsApp Gateway Dashboard (`/client/whatsapp` - WhatsAppGateway.vue)" subtitle="Koneksi sesi WhatsApp API multi-device, Webhook event dispatch, dan broadcast pesan">
        <div class="space-y-6 text-xs">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <KnWhatsAppDeviceCard
              sessionId="kanata-client-session"
              phone="+62 812-9988-7766"
              pushName="Toko Online Bot"
              status="connected"
              :messagesSent="8492"
              webhookUrl="https://api.myproject.com/wa/webhook"
              expiresAt="25 Hari Lagi"
            />

            <!-- Webhook Tester Mockup -->
            <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-4">
              <h4 class="font-bold text-white text-sm">Kirim Pesan Uji Coba (Test API)</h4>
              <div class="space-y-3">
                <KnInput label="Nomor Tujuan WhatsApp" placeholder="628123456789" />
                <div>
                  <label class="text-xs font-semibold text-white block mb-1.5">Pesan Teks</label>
                  <textarea rows="3" class="w-full p-3 rounded-xl bg-cinema-card border border-cinema-border text-white text-xs focus:outline-none focus:border-brand" placeholder="Halo! Ini adalah pesan uji coba dari Ireng WhatsApp Gateway."></textarea>
                </div>
                <KnButton variant="primary" label="Kirim Pesan Sekarang" block>
                  <template #prefix><i class="fa-solid fa-paper-plane mr-1"></i></template>
                </KnButton>
              </div>
            </div>
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 5. INVOICES & BILLING -->
    <div v-if="activeSubTab === 'billing'" class="space-y-8">
      <KnCard title="5. Tagihan & Pembayaran (`/client/invoices` - Invoices.vue / InvoiceDetail.vue)" subtitle="Daftar invoice, riwayat transaksi, top up saldo otomatis via QRIS Pakasir">
        <div class="space-y-6 text-xs">
          <KnInvoiceCard
            invoiceNumber="INV-202608-9941"
            status="unpaid"
            issueDate="20 Agu 2026"
            dueDate="23 Agu 2026"
            :items="[
              { name: 'LXC Compute Pro 4GB (Jakarta Cyber)', details: '2 vCPU AMD EPYC • 4GB RAM • 60GB NVMe • Dedicated Domain', duration: '1 Bulan', price: 65000, total: 65000 }
            ]"
            :discount="0"
          />

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <KnTopUpPresets />
            <div class="space-y-3">
              <h4 class="font-bold text-white text-sm">Metode Pembayaran Instan</h4>
              <KnPaymentMethodCard id="qris" name="QRIS Instant" description="BCA, Mandiri, GoPay, OVO, Dana" icon="fa-solid fa-qrcode" tag="Otomatis" selected />
              <KnPaymentMethodCard id="va" name="Bank Virtual Account" description="Verifikasi 24/7 tanpa kirim bukti transfer" icon="fa-solid fa-building-columns" />
            </div>
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 6. SUPPORT TICKETS -->
    <div v-if="activeSubTab === 'tickets'" class="space-y-8">
      <KnCard title="6. Tiket Bantuan Support (`/client/tickets` - Tickets.vue / TicketDetail.vue)" subtitle="Pusat bantuan customer dengan status penanganan dan thread percakapan staff">
        <div class="space-y-6 text-xs">
          <div class="space-y-4 p-4 rounded-2xl bg-cinema-surface border border-cinema-border">
            <div class="flex items-center justify-between border-b border-cinema-border pb-3">
              <div>
                <h4 class="font-bold text-white text-sm">#TCK-2026-904 — Konfigurasi Reverse Proxy SSL Domain</h4>
                <p class="text-xs text-kn-muted mt-0.5">Departemen: Dukungan Teknis • Dibuat: 20 Agu 2026</p>
              </div>
              <KnBadge variant="success" label="Resolved" dot />
            </div>

            <!-- Staff Bubble -->
            <div class="flex items-start gap-3">
              <KnAvatar name="Engineer Support" status="online" size="sm" />
              <div class="flex-1 bg-cinema-card border border-cinema-border p-4 rounded-2xl rounded-tl-none space-y-1.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-brand-light">Ireng Technical Support</span>
                  <span class="text-[10px] text-kn-muted">11:02 WIB</span>
                </div>
                <p class="text-xs text-kn-text">Sertifikat SSL Cloudflare untuk domain api.myproject.id telah aktif dan traffic telah di-forward ke port 3000 container Anda.</p>
              </div>
            </div>

            <!-- Client Reply -->
            <div class="flex items-start gap-3 justify-end">
              <div class="max-w-md bg-brand/15 border border-brand/30 p-4 rounded-2xl rounded-tr-none text-right space-y-1.5">
                <div class="flex items-center justify-between text-xs gap-4">
                  <span class="text-[10px] text-kn-muted">11:05 WIB</span>
                  <span class="font-bold text-white">Roy (Customer)</span>
                </div>
                <p class="text-xs text-kn-text text-left">Mantap sekali, HTTPS sudah aktif dan API bisa diakses publik. Terima kasih tim Ireng! 🚀</p>
              </div>
              <KnAvatar name="Roy Han" size="sm" />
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
import KnBadge from '../../elements/KnBadge.vue'
import KnInput from '../../elements/KnInput.vue'
import KnAvatar from '../../elements/KnAvatar.vue'
import KnStatsCard from '../../components/KnStatsCard.vue'
import KnServerCard from '../../components/KnServerCard.vue'
import KnResourceGauge from '../../components/KnResourceGauge.vue'
import KnPortForwardingTable from '../../components/KnPortForwardingTable.vue'
import KnDomainMapping from '../../components/KnDomainMapping.vue'
import KnBackupCard from '../../components/KnBackupCard.vue'
import KnDangerZone from '../../components/KnDangerZone.vue'
import KnWhatsAppDeviceCard from '../../components/KnWhatsAppDeviceCard.vue'
import KnInvoiceCard from '../../components/KnInvoiceCard.vue'
import KnTopUpPresets from '../../components/KnTopUpPresets.vue'
import KnPaymentMethodCard from '../../components/KnPaymentMethodCard.vue'
import KnEnvEditor from '../../components/KnEnvEditor.vue'
import KnActivityTimeline from '../../components/KnActivityTimeline.vue'

const activeSubTab = ref('overview')

const subTabs = [
  { id: 'overview', label: '1. Dashboard Overview', icon: 'fa-solid fa-chart-pie' },
  { id: 'compute', label: '2. LXC & KVM Servers', icon: 'fa-solid fa-server' },
  { id: 'apps', label: '3. Docker App Servers', icon: 'fa-brands fa-docker' },
  { id: 'whatsapp', label: '4. WhatsApp Gateway', icon: 'fa-brands fa-whatsapp' },
  { id: 'billing', label: '5. Invoices & Billing', icon: 'fa-solid fa-credit-card' },
  { id: 'tickets', label: '6. Support Tickets', icon: 'fa-solid fa-headset' }
]

const sampleActivities = [
  { title: 'Server Started', description: 'Instance lxc-web-production dinyalakan', timestamp: '5 menit lalu', type: 'success' },
  { title: 'Auto-Backup Success', description: 'Snapshot ZFS harian tersimpan', timestamp: '2 jam lalu', type: 'info' }
]
</script>
