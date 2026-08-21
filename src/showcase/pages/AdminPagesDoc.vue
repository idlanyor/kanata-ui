<template>
  <div class="space-y-12 text-kn-text">
    <!-- Section Header -->
    <div class="border-b border-cinema-border pb-6">
      <div class="flex items-center gap-2">
        <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
          Page Anatomy Breakdown
        </span>
        <span class="text-xs text-kn-muted font-mono">• Admin Panel Operations</span>
      </div>
      <h2 class="text-2xl font-bold text-white mt-2">Bedah UI: Halaman Admin Panel</h2>
      <p class="text-sm text-kn-text-soft mt-1">
        Dokumentasi visual untuk manajemen internal: Business Analytics, Node & Hardware Monitor, Bandwidth Traffic, Manajemen Customer, Email Manager, Docker Eggs Catalog, dan Promo Kupon.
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

    <!-- 1. ADMIN OVERVIEW -->
    <div v-if="activeSubTab === 'overview'" class="space-y-8">
      <KnCard title="1. Admin Overview (`/admin/overview` - Overview.vue)" subtitle="Ringkasan eksekutif pendapatan MRR, server aktif, antrean tiket, dan pertumbuhan customer">
        <div class="space-y-6 text-xs">
          <!-- Admin Stats Cards Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KnStatsCard
              label="Monthly Recurring Revenue"
              value="Rp 34.850.000"
              trend="+14.2%"
              trendLabel="vs bulan lalu"
              :trendIsPositive="true"
            />
            <KnStatsCard
              label="Total Server Berjalan"
              value="524 Server"
              trend="+38 Minggu Ini"
              trendLabel="410 LXC • 114 KVM"
              :trendIsPositive="true"
            />
            <KnStatsCard
              label="Customer Terdaftar"
              value="1.840 User"
              trend="+95 User Baru"
              trendLabel="Bulan Agustus 2026"
              :trendIsPositive="true"
            />
            <KnStatsCard
              label="Tiket Belum Ditangani"
              value="2 Tiket"
              trend="SLA Respon"
              trendLabel="Rata-rata 4.2 menit"
              :trendIsPositive="true"
            />
          </div>

          <!-- Nodes Health Grid Preview -->
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-white text-sm">Status Node Proxmox VE Datacenter</h4>
              <span class="text-xs font-mono text-emerald-400 font-bold">● 4/4 Node Sehat</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <KnNodeCard nodeName="pve-id-cyber01" cluster="Jakarta Cyber IDC (Primary)" :cpuLoad="48" memoryText="186GB / 256GB" uptime="45d 12h" :activeContainers="142" :temperature="42" />
              <KnNodeCard nodeName="pve-sg-equinix01" cluster="Singapore Equinix SG1" :cpuLoad="34" memoryText="120GB / 256GB" uptime="92d 04h" :activeContainers="98" :temperature="38" />
            </div>
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 2. HARDWARE & BANDWIDTH MONITOR -->
    <div v-if="activeSubTab === 'hardware'" class="space-y-8">
      <KnCard title="2. Hardware & Bandwidth Monitor (`/admin/hardware` & `/admin/bandwidth`)" subtitle="Pemantauan beban CPU core, temperatur sensor hardware, dan lalu lintas bandwidth datacenter">
        <div class="space-y-6 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KnResourceGauge label="Agregat CPU Cluster" :value="41" valueText="41%" :percent="41" subtext="128 Cores Total" variant="auto" />
            <KnResourceGauge label="Agregat RAM Terpakai" :value="68" valueText="348 GB" :percent="68" max="512 GB" subtext="DDR4 ECC Reg" variant="auto" />
            <KnResourceGauge label="Storage Pool (ZFS)" :value="54" valueText="4.3 TB" :percent="54" max="8.0 TB" subtext="NVMe RAID-10" variant="brand" />
            <KnResourceGauge label="Total Bandwidth Out" :value="48" valueText="4.8 Gbps" :percent="48" max="10 Gbps" subtext="Kapasitas Port" variant="fuchsia" />
          </div>

          <!-- Network Diagnostic Mockup -->
          <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-3">
            <div class="flex items-center justify-between">
              <span class="font-bold text-white text-sm">Lalu Lintas Jaringan Real-Time (Throughput)</span>
              <span class="text-xs font-mono text-kn-muted">Update per 1 detik via WebSocket</span>
            </div>
            <KnTerminalPreview
              title="bandwidth-monitor — vnstat / iftop"
              status="live capture (eth0 / bond0)"
              :lines="[
                { text: 'rx: 1.24 Gbit/s (148.2 kpackets/s) | tx: 4.82 Gbit/s (412.0 kpackets/s)', class: 'text-brand-light' },
                { text: 'Top Destination: AS13335 (Cloudflare CDN) - 1.84 Gbit/s', class: 'text-emerald-400' },
                { text: 'Top Source Node: pve-id-cyber01 (Port 80/443 Web Traffic)', class: 'text-zinc-300' },
                { text: 'DDoS Mitigation Engine: Active (0 attack vectors detected)', class: 'text-emerald-400' }
              ]"
            />
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 3. CUSTOMER MANAGEMENT -->
    <div v-if="activeSubTab === 'users'" class="space-y-8">
      <KnCard title="3. Manajemen Customer (`/admin/users` - Users.vue)" subtitle="Pencarian akun customer, penyesuaian saldo, reset password, dan audit server user">
        <div class="space-y-6 text-xs">
          <KnDataTable
            :columns="userColumns"
            :data="userData"
          >
            <template #cell-status="{ value }">
              <KnBadge
                :variant="value === 'Active' ? 'success' : 'danger'"
                :label="value"
                dot
              />
            </template>
            <template #cell-balance="{ value }">
              <span class="font-mono font-bold text-white">{{ value }}</span>
            </template>
            <template #cell-actions="{ row }">
              <div class="flex items-center justify-end gap-1.5">
                <KnButton size="xs" variant="secondary" label="Edit Saldo" />
                <KnButton size="xs" variant="ghost" label="Impersonate" />
              </div>
            </template>
          </KnDataTable>
        </div>
      </KnCard>
    </div>

    <!-- 4. EMAIL & NOTIFICATION MANAGER -->
    <div v-if="activeSubTab === 'email'" class="space-y-8">
      <KnCard title="4. Email & Notification Manager (`/admin/email` - EmailManager.vue)" subtitle="Monitoring pengiriman email transaksional invoice, notifikasi tiket, dan template editor">
        <div class="space-y-6 text-xs">
          <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-4">
            <div class="flex items-center justify-between border-b border-cinema-border pb-3">
              <div>
                <h4 class="font-bold text-white text-sm">Log Pengiriman Email Transaksional (SMTP / Resend)</h4>
                <p class="text-xs text-kn-muted mt-0.5">Status pengiriman notifikasi server, tagihan invoice, dan aktivasi akun</p>
              </div>
              <KnBadge variant="success" label="SMTP Connected" dot />
            </div>

            <div class="space-y-2 font-mono text-xs">
              <div class="p-3 rounded-xl bg-cinema-card border border-cinema-border flex items-center justify-between">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-white font-bold">Tagihan Invoice #INV-202608-8821</span>
                    <KnBadge variant="success" label="Delivered" dot />
                  </div>
                  <p class="text-[11px] text-kn-muted font-sans mt-0.5">Kepada: customer@gmail.com • Subjek: Tagihan Server Anda Telah Terbit</p>
                </div>
                <span class="text-[10px] text-kn-muted">5 menit lalu</span>
              </div>

              <div class="p-3 rounded-xl bg-cinema-card border border-cinema-border flex items-center justify-between">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-white font-bold">Server Provisioned: lxc-prod-web-01</span>
                    <KnBadge variant="success" label="Delivered" dot />
                  </div>
                  <p class="text-[11px] text-kn-muted font-sans mt-0.5">Kepada: developer@startup.id • Subjek: Detail Akses Container Anda</p>
                </div>
                <span class="text-[10px] text-kn-muted">20 menit lalu</span>
              </div>
            </div>
          </div>
        </div>
      </KnCard>
    </div>

    <!-- 5. DOCKER EGGS & TEMPLATES -->
    <div v-if="activeSubTab === 'eggs'" class="space-y-8">
      <KnCard title="5. Docker Eggs & Template Script Editor (`/admin/eggs` - Eggs.vue / EggEditor.vue)" subtitle="Katalog Docker image & konfigurasi script auto-install Pterodactyl">
        <div class="space-y-6 text-xs">
          <div class="space-y-4">
            <KnOsSelector />
            <KnCodeBox
              title="Docker Container Install Script (Bash / Egg Entrypoint)"
              language="BASH"
              content="#!/bin/bash
echo '==> Cloning application repository...'
git clone ${GIT_REPO_URL} /app
cd /app
echo '==> Installing dependencies...'
npm install --production
echo '==> Starting application on port ${PORT}...'
npm start"
            />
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
import KnStatsCard from '../../components/KnStatsCard.vue'
import KnNodeCard from '../../components/KnNodeCard.vue'
import KnResourceGauge from '../../components/KnResourceGauge.vue'
import KnTerminalPreview from '../../components/KnTerminalPreview.vue'
import KnDataTable from '../../components/KnDataTable.vue'
import KnOsSelector from '../../components/KnOsSelector.vue'
import KnCodeBox from '../../components/KnCodeBox.vue'

const activeSubTab = ref('overview')

const subTabs = [
  { id: 'overview', label: '1. Admin Overview', icon: 'fa-solid fa-chart-line' },
  { id: 'hardware', label: '2. Hardware & Bandwidth', icon: 'fa-solid fa-microchip' },
  { id: 'users', label: '3. Manajemen Customer', icon: 'fa-solid fa-users' },
  { id: 'email', label: '4. Email & Notifikasi', icon: 'fa-solid fa-envelope' },
  { id: 'eggs', label: '5. Docker Eggs Catalog', icon: 'fa-brands fa-docker' }
]

const userColumns = [
  { key: 'name', label: 'Nama Customer', sortable: true },
  { key: 'email', label: 'Alamat Email' },
  { key: 'balance', label: 'Saldo Akun' },
  { key: 'servers', label: 'Server Aktif' },
  { key: 'status', label: 'Status Akun' },
  { key: 'actions', label: 'Aksi', headerClass: 'text-right', cellClass: 'text-right' }
]

const userData = ref([
  { id: 1, name: 'Roy Han', email: 'roy@irengcloud.com', balance: 'Rp 150.000', servers: '4 Unit', status: 'Active' },
  { id: 2, name: 'Budi Santoso', email: 'budi@startup.co.id', balance: 'Rp 45.000', servers: '2 Unit', status: 'Active' },
  { id: 3, name: 'Andi Wijaya', email: 'andi@gmail.com', balance: 'Rp 0', servers: '1 Unit', status: 'Active' },
  { id: 4, name: 'Spam User', email: 'bot99@tempmail.org', balance: 'Rp 0', servers: '0 Unit', status: 'Suspended' }
])
</script>
