<template>
  <div class="space-y-8 text-kn-text">
    <div>
      <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/10 text-brand-light border border-brand/20">Molecules</span>
      <h2 class="text-2xl font-bold text-white mt-2">Drawers, Alerts & Feedback Banners</h2>
      <p class="text-sm text-kn-text-soft mt-1">Komponen slide-over drawer, notifikasi, toast, breadcrumbs, dan pagination.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <KnCard title="Slide-over Drawers" subtitle="Panel inspeksi detail samping">
        <div class="space-y-3">
          <p class="text-xs text-kn-text-soft">Gunakan drawer untuk panel detail inspeksi node tanpa meninggalkan halaman aktif.</p>
          <div class="flex flex-wrap gap-3 pt-2">
            <KnButton variant="secondary" label="Buka KnDrawer (Slide-over)" @click="isDrawerOpen = true">
              <template #prefix><i class="fa-solid fa-bars-staggered mr-1"></i></template>
            </KnButton>
          </div>
        </div>
      </KnCard>

      <KnCard title="KnDropdown & KnBreadcrumb" subtitle="Menu konteks dan navigasi hirarkis">
        <div class="space-y-4">
          <KnBreadcrumb
            :items="[
              { label: 'Client Area' },
              { label: 'LXC Containers' },
              { label: 'ubuntu-noble-web' }
            ]"
          />

          <div class="pt-2">
            <KnDropdown label="Aksi Cepat Instance">
              <div class="py-1">
                <button class="w-full text-left px-4 py-2 text-xs text-kn-text hover:bg-cinema-surface hover:text-white transition-colors flex items-center gap-2">
                  <i class="fa-solid fa-rotate text-brand-light"></i>
                  <span>Restart Server</span>
                </button>
                <button class="w-full text-left px-4 py-2 text-xs text-kn-text hover:bg-cinema-surface hover:text-white transition-colors flex items-center gap-2">
                  <i class="fa-solid fa-camera text-brand-light"></i>
                  <span>Buat Snapshot</span>
                </button>
                <div class="my-1 border-t border-cinema-border"></div>
                <button class="w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2">
                  <i class="fa-solid fa-power-off"></i>
                  <span>Stop Paksa</span>
                </button>
              </div>
            </KnDropdown>
          </div>
        </div>
      </KnCard>
    </div>

    <KnCard title="KnAlert & KnToast" subtitle="Feedback & notification banners">
      <div class="space-y-3">
        <KnAlert
          variant="info"
          title="Informasi Pemeliharaan Node"
          message="Node Datacenter SG-01 akan menjalani update kernel pada hari Minggu pukul 02:00 WIB."
        />
        <KnAlert
          variant="success"
          title="Provisioning Berhasil"
          message="LXC Container telah aktif dan siap diakses via IP 103.187.146.12."
        />
        <div class="flex flex-wrap gap-4 pt-2">
          <KnToast
            title="Disk NVMe Penuh"
            message="Kapasitas tersisa kurang dari 5% pada volume root."
            variant="danger"
          />
          <KnToast
            title="Backup Berhasil"
            message="Snapshot otomatis tersimpan ke S3 repository."
            variant="success"
          />
        </div>
      </div>
    </KnCard>

    <!-- Interactive Drawer -->
    <KnDrawer
      v-model="isDrawerOpen"
      title="Detail Node Singapore SG-01"
      description="Statistik real-time hardware dan network."
      placement="right"
    >
      <div class="space-y-4 text-sm">
        <KnAlert variant="info" title="Node Health" message="Semua sensor temperatur normal (41°C)." />
        <div class="p-4 rounded-xl bg-cinema-surface border border-cinema-border space-y-2">
          <div class="flex justify-between text-xs">
            <span class="text-kn-muted">CPU Model</span>
            <span class="text-white font-mono">AMD EPYC 7763 64-Core</span>
          </div>
          <div class="flex justify-between text-xs">
            <span class="text-kn-muted">Total RAM</span>
            <span class="text-white font-mono">256 GB ECC Registered</span>
          </div>
          <div class="flex justify-between text-xs">
            <span class="text-kn-muted">Uptime</span>
            <span class="text-emerald-400 font-mono">89 hari 14 jam</span>
          </div>
        </div>
      </div>

      <template #footer>
        <KnButton variant="secondary" block label="Tutup Drawer" @click="isDrawerOpen = false" />
      </template>
    </KnDrawer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import KnCard from '../../components/KnCard.vue'
import KnButton from '../../elements/KnButton.vue'
import KnDrawer from '../../ui/KnDrawer.vue'
import KnAlert from '../../ui/KnAlert.vue'
import KnToast from '../../ui/KnToast.vue'
import KnDropdown from '../../ui/KnDropdown.vue'
import KnBreadcrumb from '../../ui/KnBreadcrumb.vue'

const isDrawerOpen = ref(false)
</script>
