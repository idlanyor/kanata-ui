# AI Guide & Schema Reference: Kanata-UI (Ireng Design System)

> **Untuk AI Coding Assistants (Claude, GPT, Gemini, Cursor, Copilot, Antigravity)**  
> Dokumen ini adalah panduan referensi standar untuk menghasilkan kode frontend Vue 3 yang 100% konsisten dengan ekosistem **IrengCloud** dan library **Kanata-UI**.

---

## 🛑 1. Core Directives (Aturan Utama untuk AI)

Ketika Anda diminta membuat atau memodifikasi komponen, modal, atau halaman di Ireng:

1. **Dilarang Keras Menggunakan Raw Emoji untuk Icon**:
   - ❌ `<span>⚡ Server</span>`, `<span>✓ Aktif</span>`, `<span>📱 WhatsApp</span>`
   - ✅ `<i class="fa-solid fa-server mr-2 text-brand-light"></i> Server`
   - ✅ `<i class="fa-solid fa-check text-emerald-400 mr-1"></i> Aktif`
   - ✅ `<i class="fa-brands fa-whatsapp text-emerald-400"></i>`

2. **Gunakan Konvensi Warna Cinema Dark**:
   - Base Background: `bg-cinema-bg` (`#050505`)
   - Panel & Row Surface: `bg-cinema-surface` (`#101012`)
   - Elevated Card: `bg-cinema-card` (`#16161a`)
   - Border Standard: `border-cinema-border` (`#242429` atau `border-white/10`)
   - Text Muted: `text-kn-muted` (`text-zinc-500` / `text-zinc-400`)

3. **Gunakan Accent Dynamic Theme Variables**:
   - `bg-brand`: Warna tema primer aktif (default Cyber Violet `#8b5cf6`)
   - `text-brand-light`: Warna teks terang beraksen tema
   - `border-brand`: Border beraksen tema
   - `bg-brand-gradient`: Gradien duotone (Primary ➔ Secondary)
   - `shadow-kn-glow`: Efek pendaran micro-glow lembut

4. **Komposisi Vue 3 Modern**:
   - Selalu gunakan `<script setup>` (Composition API).
   - Gunakan `defineProps()`, `defineEmits()`, dan `ref()` / `computed()`.

---

## 📦 2. Katalog Komponen & API Reference Table

### A. Primitives & Form Elements

| Komponen | Props Utama | Events / v-model | Contoh Penggunaan |
| :--- | :--- | :--- | :--- |
| `KnButton` | `variant` (`primary`, `gradient`, `secondary`, `outline`, `ghost`, `danger`, `glass`), `size` (`xs`, `sm`, `md`, `lg`), `glow` (bool), `loading` (bool), `disabled` (bool), `label` (string) | `@click` | `<KnButton variant="gradient" label="Simpan" glow @click="save" />` |
| `KnInput` | `label`, `placeholder`, `type`, `error`, `hint`, `required`, `clearable` | `v-model` | `<KnInput v-model="hostname" label="Hostname" placeholder="ubuntu-web" />` |
| `KnOtpInput` | `length` (default: 6), `autofocus` (bool) | `v-model` (string) | `<KnOtpInput v-model="otpCode" :length="6" />` |
| `KnBadge` | `variant` (`brand`, `success`, `warning`, `danger`, `neutral`, `fuchsia`), `label`, `dot` (bool), `pulse` (bool) | - | `<KnBadge variant="success" label="Running" dot pulse />` |
| `KnSwitch` | `label`, `size` (`sm`, `md`), `disabled` (bool) | `v-model` (bool) | `<KnSwitch v-model="autoRenew" label="Auto Renew" />` |
| `KnCheckbox` | `label`, `disabled` (bool) | `v-model` (bool) | `<KnCheckbox v-model="agree" label="Setuju TOS" />` |
| `KnAvatar` | `name`, `src`, `size` (`xs`, `sm`, `md`, `lg`), `status` (`online`, `busy`, `offline`) | - | `<KnAvatar name="Roy Han" status="online" size="sm" />` |
| `KnKbd` | - | - | `<KnKbd>⌘K</KnKbd>` |

---

### B. UI Molecules, Overlays & Modals

| Komponen | Props Utama | Slots / Events | Contoh Penggunaan |
| :--- | :--- | :--- | :--- |
| `KnModal` | `title`, `description`, `maxWidth` (`sm`, `md`, `lg`, `xl`, `2xl`), `closable` (bool) | `v-model` (bool), `#header`, default, `#footer` | `<KnModal v-model="isOpen" title="Modal Title"><p>Konten</p><template #footer><KnButton label="OK" /></template></KnModal>` |
| `KnDrawer` | `title`, `description`, `placement` (`right`, `left`) | `v-model` (bool), default, `#footer` | `<KnDrawer v-model="isDrawer" title="Node SG-01">Detail node...</KnDrawer>` |
| `KnAlert` | `variant` (`info`, `success`, `warning`, `danger`), `title`, `message`, `closable` | `@close` | `<KnAlert variant="info" title="Info" message="Maintenance 02:00" />` |
| `KnToast` | `variant` (`brand`, `success`, `warning`, `danger`), `title`, `message` | `@close` | `<KnToast title="Berhasil" message="Snapshot tersimpan" variant="success" />` |
| `KnDropdown` | `label`, `placement` | default (slot item) | `<KnDropdown label="Aksi">...items...</KnDropdown>` |
| `KnBreadcrumb` | `items` (`[{ label, to }]`) | `@navigate` | `<KnBreadcrumb :items="[{ label: 'Home' }, { label: 'Server' }]" />` |

---

### C. Cloud Compute & Infrastructure Components

| Komponen | Props Utama | Events | Deskripsi & Kasus Pakai |
| :--- | :--- | :--- | :--- |
| `KnServerCard` | `name`, `serverType` (`LXC`, `KVM`, `App`), `status` (`running`, `stopped`), `ip`, `location`, `cpu` (0..100), `ram` (0..100), `ramText` | `@click`, `@start`, `@stop`, `@restart` | Kartu ringkasan instance server dengan power actions. |
| `KnResourceGauge` | `label`, `value`, `valueText`, `percent` (0..100), `max`, `subtext`, `variant` (`auto`, `brand`, `fuchsia`) | - | Meteran progress utilitas CPU/RAM/Disk/Bandwidth. |
| `KnTerminalPreview` | `title`, `status`, `lines` (`[{ text, class }]`) | `@copy` | Mockup web shell terminal XTerm. |
| `KnPortForwardingTable` | `rules` (`[{ internalPort, publicPort, protocol, status }]`) | `@add`, `@delete` | Tabel alokasi NAT port forwarding publik ke container. |
| `KnDomainMapping` | `domain`, `targetPort`, `sslStatus` (`active`, `pending`) | `@add`, `@remove` | Panel konfigurasi domain kustom & SSL reverse proxy. |
| `KnBackupCard` | `name`, `size`, `createdAt`, `backupType` | `@restore`, `@download`, `@delete` | Kartu file snapshot ZFS backup. |
| `KnOsSelector` | `templates` (`[{ id, name, version, icon }]`) | `v-model` (string) | Grid selektor distro OS (Ubuntu, Debian, Alpine, dll). |
| `KnNodeCard` | `nodeName`, `cluster`, `cpuModel`, `status`, `cpuLoad`, `memoryText`, `uptime`, `temperature` | - | Pemantau kesehatan node cluster Proxmox VE. |

---

### D. Billing, Commerce & Top-Up

| Komponen | Props Utama | Events | Deskripsi & Kasus Pakai |
| :--- | :--- | :--- | :--- |
| `KnInvoiceCard` | `invoiceNumber`, `status` (`paid`, `unpaid`), `issueDate`, `dueDate`, `items` (array), `discount` (number) | `@pay`, `@download-pdf` | Rincian tagihan invoice lengkap + hitungan PPN 11%. |
| `KnTopUpPresets` | `presets` (`[25000, 50000, 100000, 250000, 500000, 1000000]`) | `v-model` (number) | Tombol seleksi cepat nominal isi ulang saldo akun. |
| `KnPaymentMethodCard` | `id`, `name`, `description`, `icon` (FontAwesome class), `tag`, `selected` (bool) | `@select` (id) | Kartu pilihan pembayaran (QRIS, VA Bank, Saldo Akun). |
| `KnPricingCard` | `name`, `description`, `priceText`, `period`, `features` (array), `highlighted` (bool), `popularBadge` | `@select` | Kartu katalog paket harga langganan. |

---

### E. Communication, Security & Ops

| Komponen | Props Utama | Events | Deskripsi & Kasus Pakai |
| :--- | :--- | :--- | :--- |
| `KnWhatsAppDeviceCard` | `sessionId`, `phone`, `pushName`, `status`, `messagesSent`, `webhookUrl`, `expiresAt` | `@scan-qr`, `@test-message`, `@disconnect` | Kartu sesi multi-device WhatsApp API Gateway. |
| `KnCodeBox` | `title`, `content`, `language`, `copyable` (bool), `secret` (bool) | `@copied` | Container token API rahasia / SSH Key dengan secret toggle. |
| `KnEnvEditor` | `modelValue` (`[{ key, value, revealed }]`) | `v-model` (array) | Editor variabel lingkungan `.env` aplikasi Docker. |
| `KnDangerZone` | - | `@rebuild`, `@destroy` | Container pengaman aksi berbahaya (reinstall/terminate). |
| `KnActivityTimeline` | `items` (`[{ title, description, timestamp, type }]`) | `@view-all` | Timeline log audit aktivitas sistem & transaksi. |

---

## 🎨 3. Page Blueprint Recipes (Resep Struktur Halaman)

### Template Halaman Client Dashboard:
```html
<template>
  <div class="space-y-6">
    <!-- 1. Header Page Title & Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-xl sm:text-2xl font-bold text-white tracking-tight">Manajemen LXC Container</h1>
        <p class="text-xs text-kn-muted mt-1">Kelola instance virtual private server dan alokasi port publik</p>
      </div>
      <div class="flex items-center gap-2">
        <KnButton variant="gradient" label="Order Server Baru" glow @click="openOrderModal">
          <template #prefix><i class="fa-solid fa-plus mr-1"></i></template>
        </KnButton>
      </div>
    </div>

    <!-- 2. Metric Stats Cards Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KnStatsCard label="Total Instance" value="3 Running" trend="+1 Aktif" :trendIsPositive="true" />
      <KnStatsCard label="RAM Terpakai" value="4.8 GB / 8.0 GB" trend="60% Load" :trendIsPositive="true" />
      <KnStatsCard label="Sisa Saldo Akun" value="Rp 125.000" trend="Cukup 30 hari" :trendIsPositive="true" />
      <KnStatsCard label="Port Publik Terpakai" value="5 / 10 Port" trend="NAT Alokasi" :trendIsPositive="true" />
    </div>

    <!-- 3. Server List Section -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <KnServerCard
        v-for="srv in servers"
        :key="srv.id"
        :name="srv.name"
        :serverType="srv.type"
        :status="srv.status"
        :ip="srv.ip"
        :location="srv.location"
        :cpu="srv.cpu"
        :ram="srv.ram"
        :ramText="srv.ramText"
        @click="navigateToDetail(srv.id)"
      />
    </div>
  </div>
</template>
```

---

## 🚀 4. Standar Modal Recipe (Pop-up Dialog)

Setiap pembuatan modal interaktif wajib mengikuti struktur berikut:
```html
<template>
  <KnModal
    v-model="isModalOpen"
    title="Alokasi Port Forwarding NAT"
    description="Petakan port internal LXC container ke IP publik IrengCloud"
    maxWidth="md"
  >
    <!-- Form Body -->
    <div class="space-y-4 text-xs">
      <KnInput v-model="internalPort" label="Port Internal Container" placeholder="misal: 3000 atau 8080" type="number" />
      <div>
        <label class="text-xs font-semibold text-white block mb-1.5">Protokol Jaringan</label>
        <select v-model="protocol" class="w-full px-3 py-2 rounded-xl bg-cinema-surface border border-cinema-border text-white text-xs focus:outline-none focus:border-brand">
          <option value="TCP">TCP (HTTP, WebSocket, SSH)</option>
          <option value="UDP">UDP (Voice, Gaming)</option>
          <option value="TCP_UDP">TCP + UDP</option>
        </select>
      </div>
      <KnInput v-model="label" label="Keterangan Servis" placeholder="misal: Backend Express API" />
    </div>

    <!-- Actions Footer -->
    <template #footer>
      <KnButton variant="secondary" label="Batal" @click="isModalOpen = false" />
      <KnButton variant="primary" label="Simpan Port" :loading="isSubmitting" @click="handleSubmit">
        <template #prefix><i class="fa-solid fa-check mr-1"></i></template>
      </KnButton>
    </template>
  </KnModal>
</template>
```

---

## 📌 5. Ringkasan Import Checklist untuk AI

```javascript
// Import langsung dari barrel export kanata-ui
import {
  KnButton,
  KnInput,
  KnBadge,
  KnSwitch,
  KnCheckbox,
  KnSpinner,
  KnKbd,
  KnAvatar,
  KnOtpInput,
  KnModal,
  KnDrawer,
  KnToast,
  KnDropdown,
  KnBreadcrumb,
  KnAlert,
  KnAccordion,
  KnPagination,
  KnCard,
  KnDataTable,
  KnStatsCard,
  KnEmptyState,
  KnServerCard,
  KnResourceGauge,
  KnTerminalPreview,
  KnCodeBox,
  KnInvoiceCard,
  KnPaymentMethodCard,
  KnPortForwardingTable,
  KnDomainMapping,
  KnBackupCard,
  KnOsSelector,
  KnPricingCard,
  KnWhatsAppDeviceCard,
  KnTopUpPresets,
  KnEnvEditor,
  KnDangerZone,
  KnActivityTimeline,
  KnNodeCard
} from '@/kanata-ui/src'
```

---

## 🏛️ 6. Panduan Khusus Berdasarkan Area (Area Scopes)

### Area 1: Landing & Public (`/`, `/pricing/*`, `/blog/*`, `/checkout`)
- **Tujuan**: Memikat calon customer dan memaksimalkan konversi checkout.
- **Aturan Visual**:
  - Gunakan font display besar (`text-2xl` s/d `text-4xl`), gradient text `bg-gradient-to-r`, dan glow effects (`shadow-kn-glow`).
  - Hero Section wajib menyertakan live demo terminal (`KnTerminalPreview`) atau CTA order instan.
  - Form Checkout wajib menampilkan kalkulasi rincian biaya transparan (Subtotal, PPN 11%, Diskon Kupon).

### Area 2: Client Dashboard (`/client/*`)
- **Tujuan**: Memberikan pengalaman self-service tercepat bagi developer & sysadmin untuk mengontrol VPS/LXC.
- **Aturan Visual**:
  - Gunakan kartu server informatif (`KnServerCard`) dengan live CPU/RAM gauges.
  - Untuk aksi berbahaya (rebuild OS, delete server), selalu bungkus di dalam `KnDangerZone` dengan dialog konfirmasi `KnModal`.
  - Sediakan navigasi yang ramah perangkat seluler (responsive drawer + floating bottom dock).

### Area 3: Admin Operations (`/admin/*`)
- **Tujuan**: Memberikan efisiensi maksimal bagi operator dan staf teknis untuk memantau ratusan server sekaligus.
- **Aturan Visual**:
  - Utamakan **Data Density** (tabel data `KnDataTable` yang ringkas, badge status warna-warni, pagination cepat).
  - Tampilkan metrik perangkat keras real-time (`KnNodeCard` & grafik network throughput `KnTerminalPreview`).
  - Selalu sertakan jejak log audit (`KnActivityTimeline`) untuk setiap perubahan saldo atau status user.

