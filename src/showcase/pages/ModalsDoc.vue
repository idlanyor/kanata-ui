<template>
  <div class="space-y-12 text-kn-text">
    <!-- Section Header -->
    <div class="border-b border-cinema-border pb-6">
      <div class="flex items-center gap-2">
        <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/10 text-brand-light border border-brand/20">
          Modals & Dialogs Blueprint
        </span>
        <span class="text-xs text-kn-muted font-mono">• Interactive Modal Suite</span>
      </div>
      <h2 class="text-2xl font-bold text-white mt-2">Bedah UI: Koleksi Modal & Dialog Interaktif</h2>
      <p class="text-sm text-kn-text-soft mt-1">
        Katalog lengkap modal pop-up yang digunakan di seluruh alur transaksi, komputasi server, QRIS checkout, pairing WhatsApp, 2FA, dan operasi admin IrengCloud.
      </p>
    </div>

    <!-- Modals Grid Trigger Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- 1. QRIS Payment Modal -->
      <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4">
        <div>
          <div class="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 text-brand-light flex items-center justify-center text-lg mb-3">
            <i class="fa-solid fa-qrcode"></i>
          </div>
          <h4 class="font-bold text-white text-sm">1. Modal Pembayaran QRIS Instan</h4>
          <p class="text-xs text-kn-muted mt-1">Pop-up checkout QRIS dinamis Pakasir dengan hitung mundur expired 15 menit dan verifikasi otomatis.</p>
        </div>
        <KnButton variant="primary" label="Buka Modal QRIS" block @click="modalQris = true">
          <template #prefix><i class="fa-solid fa-qrcode mr-1"></i></template>
        </KnButton>
      </div>

      <!-- 2. WhatsApp QR Scan Modal -->
      <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4">
        <div>
          <div class="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-lg mb-3">
            <i class="fa-brands fa-whatsapp"></i>
          </div>
          <h4 class="font-bold text-white text-sm">2. Modal Pairing WhatsApp QR</h4>
          <p class="text-xs text-kn-muted mt-1">QR Code pairing sesi WhatsApp multi-device dengan petunjuk scan langkah demi langkah.</p>
        </div>
        <KnButton variant="gradient" label="Buka Pairing WhatsApp" glow block @click="modalWa = true">
          <template #prefix><i class="fa-brands fa-whatsapp mr-1"></i></template>
        </KnButton>
      </div>

      <!-- 3. Setup 2FA TOTP Modal -->
      <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4">
        <div>
          <div class="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center text-lg mb-3">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <h4 class="font-bold text-white text-sm">3. Modal Aktivasi 2FA TOTP</h4>
          <p class="text-xs text-kn-muted mt-1">Scan Google Authenticator QR, salin secret key, dan konfirmasi kode 6 digit OTP.</p>
        </div>
        <KnButton variant="secondary" label="Buka Setup 2FA" block @click="modal2fa = true">
          <template #prefix><i class="fa-solid fa-key mr-1"></i></template>
        </KnButton>
      </div>

      <!-- 4. Port Forwarding Modal -->
      <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4">
        <div>
          <div class="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-lg mb-3">
            <i class="fa-solid fa-network-wired"></i>
          </div>
          <h4 class="font-bold text-white text-sm">4. Modal Tambah Port Forwarding</h4>
          <p class="text-xs text-kn-muted mt-1">Form alokasi port publik NAT ke port internal container (TCP/UDP).</p>
        </div>
        <KnButton variant="outline" label="Buka Port Forwarding" block @click="modalPort = true">
          <template #prefix><i class="fa-solid fa-plus mr-1"></i></template>
        </KnButton>
      </div>

      <!-- 5. Custom Domain Modal -->
      <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4">
        <div>
          <div class="w-10 h-10 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 flex items-center justify-center text-lg mb-3">
            <i class="fa-solid fa-globe"></i>
          </div>
          <h4 class="font-bold text-white text-sm">5. Modal Mapping Custom Domain</h4>
          <p class="text-xs text-kn-muted mt-1">Pengaturan reverse proxy Caddy / Cloudflare SSL untuk domain kustom pengguna.</p>
        </div>
        <KnButton variant="secondary" label="Buka Mapping Domain" block @click="modalDomain = true">
          <template #prefix><i class="fa-solid fa-link mr-1"></i></template>
        </KnButton>
      </div>

      <!-- 6. Danger Rebuild Modal -->
      <div class="p-5 rounded-2xl bg-red-950/10 border border-red-500/30 hover:border-red-500/50 transition-all flex flex-col justify-between space-y-4">
        <div>
          <div class="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center text-lg mb-3">
            <i class="fa-solid fa-triangle-exclamation"></i>
          </div>
          <h4 class="font-bold text-red-300 text-sm">6. Modal Konfirmasi Hapus Server</h4>
          <p class="text-xs text-kn-muted mt-1">Dialog pengaman tindakan destruktif dengan verifikasi pengetikan nama instance.</p>
        </div>
        <KnButton variant="danger" label="Buka Dialog Danger" block @click="modalDanger = true">
          <template #prefix><i class="fa-solid fa-trash-can mr-1"></i></template>
        </KnButton>
      </div>
    </div>

    <!-- ================= MODAL IMPLEMENTATIONS ================= -->

    <!-- 1. QRIS Modal -->
    <KnModal
      v-model="modalQris"
      title="Pembayaran QRIS Instant"
      description="Scan QRIS menggunakan BCA, Mandiri, GoPay, OVO, ShopeePay, atau Dana"
      maxWidth="md"
    >
      <div class="space-y-4 text-center">
        <div class="p-3 bg-white rounded-2xl inline-block shadow-lg mx-auto">
          <!-- QR Code Preview Mockup -->
          <div class="w-48 h-48 bg-zinc-900 rounded-xl flex flex-col items-center justify-center p-2 text-white relative">
            <div class="grid grid-cols-5 gap-1 w-full h-full p-2 bg-white rounded-lg">
              <div class="bg-black col-span-2 row-span-2 rounded"></div>
              <div class="bg-black/30"></div>
              <div class="bg-black col-span-2 row-span-2 rounded"></div>
              <div class="bg-black/50"></div>
              <div class="bg-brand col-span-1 row-span-1 rounded"></div>
              <div class="bg-black/40"></div>
              <div class="bg-black col-span-2 row-span-2 rounded"></div>
              <div class="bg-black/30"></div>
              <div class="bg-black col-span-2 row-span-2 rounded"></div>
            </div>
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="w-8 h-8 rounded-lg bg-brand text-white flex items-center justify-center font-bold text-xs shadow">
                K
              </div>
            </div>
          </div>
        </div>

        <div>
          <span class="text-xs text-kn-muted block">Total Tagihan:</span>
          <span class="text-2xl font-bold font-mono text-white text-brand-light">Rp 27.750</span>
          <div class="text-[11px] font-mono text-amber-400 mt-1 flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-clock"></i>
            <span>Sisa Waktu: 14:48 Menit</span>
          </div>
        </div>

        <div class="p-3 rounded-xl bg-cinema-surface border border-cinema-border text-left text-xs space-y-1">
          <div class="flex justify-between"><span class="text-kn-muted">Nomor Invoice:</span><span class="font-mono text-white">INV-202608-8821</span></div>
          <div class="flex justify-between"><span class="text-kn-muted">Merchant:</span><span class="text-white">IrengCloud Indonesia</span></div>
        </div>
      </div>

      <template #footer>
        <KnButton variant="secondary" label="Tutup" @click="modalQris = false" />
        <KnButton variant="primary" label="Cek Status Pembayaran" @click="modalQris = false">
          <template #prefix><i class="fa-solid fa-rotate mr-1"></i></template>
        </KnButton>
      </template>
    </KnModal>

    <!-- 2. WhatsApp Pairing Modal -->
    <KnModal
      v-model="modalWa"
      title="Tautkan Perangkat WhatsApp"
      description="Pindai kode QR berikut untuk menghubungkan akun WhatsApp API"
      maxWidth="md"
    >
      <div class="space-y-4 text-center">
        <div class="p-4 bg-white rounded-2xl inline-block shadow-lg mx-auto">
          <div class="w-48 h-48 bg-zinc-900 rounded-xl flex items-center justify-center text-white relative p-3">
            <i class="fa-brands fa-whatsapp text-6xl text-emerald-400"></i>
          </div>
        </div>

        <div class="text-left p-3.5 rounded-xl bg-cinema-surface border border-cinema-border space-y-2 text-xs">
          <span class="font-bold text-white block">Cara Menghubungkan:</span>
          <ol class="list-decimal list-inside space-y-1 text-kn-text-soft text-[11px]">
            <li>Buka aplikasi <strong>WhatsApp</strong> di ponsel Anda</li>
            <li>Ketuk <strong>Menu (⋮)</strong> atau <strong>Pengaturan</strong></li>
            <li>Pilih <strong>Perangkat Tertaut</strong> ➔ <strong>Tautkan Perangkat</strong></li>
            <li>Arahkan kamera ponsel Anda ke kode QR di atas</li>
          </ol>
        </div>
      </div>

      <template #footer>
        <KnButton variant="secondary" label="Batal" @click="modalWa = false" />
        <KnButton variant="gradient" label="Refresh QR Code" glow @click="modalWa = false">
          <template #prefix><i class="fa-solid fa-arrows-rotate mr-1"></i></template>
        </KnButton>
      </template>
    </KnModal>

    <!-- 3. 2FA Setup Modal -->
    <KnModal
      v-model="modal2fa"
      title="Setup Two-Factor Authentication (2FA)"
      description="Amankan akun Anda dengan Google Authenticator atau Authy"
      maxWidth="md"
    >
      <div class="space-y-4 text-xs">
        <div class="p-3 rounded-xl bg-cinema-surface border border-cinema-border space-y-2">
          <span class="font-bold text-white block">1. Pindai Kode QR atau Salin Secret Key</span>
          <div class="p-2.5 bg-cinema-card rounded-lg border border-cinema-border flex items-center justify-between font-mono text-[11px]">
            <span class="text-brand-light">JBSWY3DPEHPK3PXP</span>
            <button class="text-xs text-kn-muted hover:text-white"><i class="fa-regular fa-copy"></i></button>
          </div>
        </div>

        <div class="space-y-2">
          <span class="font-bold text-white block">2. Masukkan 6 Digit Kode Authenticator</span>
          <KnOtpInput v-model="sampleOtp" :length="6" />
        </div>
      </div>

      <template #footer>
        <KnButton variant="secondary" label="Batal" @click="modal2fa = false" />
        <KnButton variant="primary" label="Verifikasi & Aktifkan 2FA" @click="modal2fa = false" />
      </template>
    </KnModal>

    <!-- 4. Port Forwarding Modal -->
    <KnModal
      v-model="modalPort"
      title="Tambah Alokasi Port Forwarding"
      description="Petakan port internal LXC container ke IP publik IrengCloud"
      maxWidth="md"
    >
      <div class="space-y-4 text-xs">
        <KnInput label="Port Internal Container" placeholder="misal: 3000 atau 8080" type="number" />
        <div>
          <label class="text-xs font-semibold text-white block mb-1.5">Protokol Jaringan</label>
          <select class="w-full px-3 py-2 rounded-xl bg-cinema-surface border border-cinema-border text-white text-xs focus:outline-none focus:border-brand">
            <option>TCP (HTTP, WebSocket, SSH)</option>
            <option>UDP (Voice, Gaming)</option>
            <option>TCP + UDP</option>
          </select>
        </div>
        <KnInput label="Keterangan / Label Port" placeholder="misal: REST API Server" />
      </div>

      <template #footer>
        <KnButton variant="secondary" label="Batal" @click="modalPort = false" />
        <KnButton variant="primary" label="Alokasikan Port" @click="modalPort = false" />
      </template>
    </KnModal>

    <!-- 5. Custom Domain Modal -->
    <KnModal
      v-model="modalDomain"
      title="Hubungkan Custom Domain"
      description="Mapping domain pribadi ke container dengan auto-SSL Cloudflare"
      maxWidth="md"
    >
      <div class="space-y-4 text-xs">
        <KnInput label="Nama Domain / Subdomain" placeholder="api.domainanda.com" />
        <KnInput label="Port Container Tujuan" placeholder="3000" type="number" />
        <div class="p-3.5 rounded-xl bg-cinema-surface border border-cinema-border space-y-1 text-[11px]">
          <span class="font-bold text-white block">Arahkan DNS CNAME:</span>
          <p class="text-kn-muted font-mono">CNAME api ➔ cname.irengcloud.com</p>
        </div>
      </div>

      <template #footer>
        <KnButton variant="secondary" label="Batal" @click="modalDomain = false" />
        <KnButton variant="primary" label="Simpan Mapping Domain" @click="modalDomain = false" />
      </template>
    </KnModal>

    <!-- 6. Danger Rebuild Modal -->
    <KnModal
      v-model="modalDanger"
      title="Konfirmasi Penghancuran Instance"
      description="Tindakan ini bersifat permanen dan tidak dapat dipulihkan"
      maxWidth="md"
    >
      <div class="space-y-4 text-xs">
        <div class="p-3.5 rounded-xl bg-red-950/20 border border-red-500/30 text-red-300 space-y-1">
          <span class="font-bold block">Peringatan Kritis!</span>
          <p class="text-[11px]">Seluruh storage NVMe container <strong>lxc-prod-web-01</strong> akan dihapus dan IP akan dilepaskan seketika.</p>
        </div>

        <div>
          <label class="text-xs text-kn-muted block mb-1.5">Ketik <strong class="text-white font-mono">lxc-prod-web-01</strong> untuk konfirmasi:</label>
          <KnInput v-model="confirmInput" placeholder="lxc-prod-web-01" />
        </div>
      </div>

      <template #footer>
        <KnButton variant="secondary" label="Batal" @click="modalDanger = false" />
        <KnButton
          variant="danger"
          label="Hancurkan Server Permanen"
          :disabled="confirmInput !== 'lxc-prod-web-01'"
          @click="modalDanger = false; confirmInput = ''"
        />
      </template>
    </KnModal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import KnButton from '../../elements/KnButton.vue'
import KnInput from '../../elements/KnInput.vue'
import KnOtpInput from '../../elements/KnOtpInput.vue'
import KnModal from '../../ui/KnModal.vue'

const modalQris = ref(false)
const modalWa = ref(false)
const modal2fa = ref(false)
const modalPort = ref(false)
const modalDomain = ref(false)
const modalDanger = ref(false)

const sampleOtp = ref('')
const confirmInput = ref('')
</script>
