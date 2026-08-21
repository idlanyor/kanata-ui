# Kanata-UI — IrengCloud Design System & Universal Component Library

> **Kanata-UI** adalah dokumentasi hidup (*living documentation*) dan repositori komponen UI standar yang merangkum seluruh elemen visual, pola interaksi, anatomi halaman, dan komponen domain pada ekosistem **IrengCloud** (Client Dashboard, Admin Panel, Cloud Services, Billing, dan WhatsApp Gateway).

---

## 🌟 Filosofi & Arsitektur Desain

1. **4 Dedicated Area Scopes (Sistem Khusus per Area)**:
   - 🌐 **Universal Overview (`all`)**: Katalog menyeluruh seluruh token, atomik, molekul, dan blueprint.
   - 🚀 **Landing & Public System (`landing`)**: Branding memikat, tipografi display besar, pricing calculator matrix, dan checkout flow.
   - 💻 **Client Dashboard System (`client`)**: Developer self-service dashboard, kartu kontrol server, resource meters, WhatsApp API, dan floating mobile dock.
   - 🛡️ **Admin Operations System (`admin`)**: Data-dense operator tables, Proxmox cluster node sensors, live bandwidth throughput graphs, dan audit trail.

2. **Sidebar Documentation Layout**:
   - Showcase interaktif dengan navigasi sidebar sebelah kiri yang terorganisir per kategori, mendukung filter scope area, pencarian cepat (`⌘K`), dan responsive drawer di perangkat mobile.

3. **Bedah Halaman (Page Blueprints & Screen Previews)**:
   - Menguliti tata letak, komponen kunci, dan flow visual dari Landing/Public, Client Dashboard, dan Admin Operations.

4. **Modals & Dialogs Interactive Suite**:
   - Koleksi lengkap pop-up modal fungsional: QRIS Instant Checkout, WhatsApp QR Pairing, 2FA Authenticator Setup, Port Forwarding, Custom Domain Mapping, dan Danger Zone Rebuild.

4. **Cinema Dark Surface Elevation**
   - Palette bertingkat dengan kontras tinggi untuk kenyamanan dashboard 24/7:
     - `bg-cinema-bg`: `#050505` (Base background)
     - `bg-cinema-surface`: `#101012` (Card surface & panels)
     - `bg-cinema-card`: `#16161a` (Elevated card containers)
     - `border-cinema-border`: `#242429` (Subtle boundary borders)

5. **Duotone Aurora Accents**
   - Berbasis CSS Variables dinamis yang tersinkronisasi 1:1 dengan `useAccentTheme.js`:
     - `--theme-brand-500` (Warna primer aktif)
     - `--theme-secondary` (Warna aksen duotone sekunder)
     - Skala warna 11-step (50..950) + kanal RGB untuk opacity Tailwind.

6. **FontAwesome Icons Integration**
   - Seluruh icon menggunakan `@fortawesome/fontawesome-free` (`fa-solid`, `fa-brands`, `fa-regular`) tanpa emoji.

---

## 🎨 6 Preset Tema Dinamis

| Preset ID | Nama Tema | Hex Primer | Hex Sekunder | Karakteristik |
| :--- | :--- | :--- | :--- | :--- |
| `violet` | **Cyber Violet** (Default) | `#8b5cf6` | `#d946ef` | Neon Synthwave, Modern |
| `ocean` | **Ocean Cyan** | `#0ea5e9` | `#2563eb` | Clean Cloud, Enterprise |
| `emerald` | **Emerald Matrix** | `#10b981` | `#14b8a6` | High Uptime, Terminal CLI |
| `sunset` | **Sunset Orange** | `#f97316` | `#ec4899` | Energetic, High Performance |
| `rose` | **Crimson Rose** | `#f43f5e` | `#a855f7` | Pro Tier, Premium Luxury |
| `indigo` | **Neon Indigo** | `#6366f1` | `#06b6d4` | Developer-Centric SaaS |

---

## 📦 Katalog Komponen & Blueprint (64 Modul)

### 1. Bedah Halaman (Page Blueprints)
- **`LandingPagesDoc`**: Bedah halaman Landing Utama (`/`), Pricing Matrix (`/pricing/*`), Looking Glass network diagnostic (`/looking-glass`), Blog teknis (`/blog`), dan Auth/Checkout (`/login`, `/checkout`).
- **`ClientPagesDoc`**: Bedah halaman Client Overview (`/client/overview`), Server Compute LXC/KVM (`/client/lxc/:id`), Docker App Container (`/client/app/:id`), WhatsApp Gateway (`/client/whatsapp`), Invoices (`/client/invoices`), dan Support Tickets (`/client/tickets`).
- **`AdminPagesDoc`**: Bedah halaman Admin Overview (`/admin/overview`), Hardware & Bandwidth Monitor (`/admin/hardware`), Customer Management (`/admin/users`), Email Notification Manager (`/admin/email`), dan Docker Eggs Catalog (`/admin/eggs`).

### 2. Modals & Dialogs Suite (`ModalsDoc.vue`)
- **Modal QRIS Instant Checkout**: Pop-up QR Code dinamis dengan countdown timer 15 menit dan verifikasi otomatis.
- **Modal WhatsApp QR Pairing**: Multi-device QR connection dengan 4-langkah petunjuk pemindaian.
- **Modal 2FA Authenticator Setup**: QR Code authenticator, copy secret key, dan 6-digit `KnOtpInput`.
- **Modal Port Forwarding**: Form alokasi port publik ke port internal container (TCP/UDP).
- **Modal Custom Domain Mapping**: Mapping domain reverse proxy dengan auto-SSL Cloudflare.
- **Modal Danger Destroy Confirmation**: Konfirmasi aksi berbahaya dengan pengetikan manual hostname server.

### 3. Foundation & Primitives
- **`KnButton`**: Tombol multi-varian (`primary`, `gradient`, `secondary`, `outline`, `ghost`, `danger`, `glass`) dengan ukuran `xs`–`lg`, glow, dan loading state.
- **`KnInput`**: Input form modern dengan prefix, suffix, clearable, validasi error, dan hint text.
- **`KnOtpInput`**: Input kode 6-digit untuk verifikasi Two-Factor Authentication (2FA) dan OTP PIN.
- **`KnBadge`**: Status badge dengan *live pulse dot animation* (`brand`, `success`, `warning`, `danger`, `neutral`, `fuchsia`).
- **`KnSwitch`**: Toggle saklar (Auto Renew, IPv6, Nesting Container).
- **`KnCheckbox`**: Checkbox bulat beraksen brand.
- **`KnAvatar`**: Avatar inisial dengan indikator online/busy.
- **`KnKbd`**: Tampilan keyboard shortcut (`⌘K`, `Ctrl+S`).
- **`KnSpinner`**: Loading spinner berputar.

### 4. UI Molecules & Overlays
- **`KnModal`**: Pop-up dialog modal dengan backdrop blur dan header/footer slot.
- **`KnDrawer`**: Slide-over panel inspeksi detail server/node dari tepi kanan layar.
- **`KnAlert`**: Banner pesan sistem informatif (`info`, `success`, `warning`, `danger`).
- **`KnToast`**: Banner feedback mengambang.
- **`KnDropdown`**: Menu konteks opsi server.
- **`KnBreadcrumb`**: Navigasi jejak halaman bertingkat.
- **`KnAccordion`**: FAQ collapse panel.
- **`KnPagination`**: Pengatur nomor halaman.
- **`KnTabs`**: Segmented tab control.

### 5. Compute & Cloud Infrastructure
- **`KnServerCard`**: Kartu instance server dengan badge status, alamat IP, tombol aksi daya (`Start`, `Restart`, `Stop`), dan gauge CPU/RAM.
- **`KnResourceGauge`**: Meteran utilitas CPU, RAM, NVMe Disk, dan Bandwidth dengan penyesuaian warna otomatis saat kapasitas kritis (>75% warning, >90% danger).
- **`KnTerminalPreview`**: Mockup web console terminal XTerm dengan toolbar window, status koneksi PTY, dan tombol salin output.
- **`KnPortForwardingTable`**: Tabel aturan pemetaan port publik ke port internal container.
- **`KnDomainMapping`**: Pengaturan domain kustom dan reverse proxy dengan status SSL Cloudflare.
- **`KnBackupCard`**: Kartu snapshot backup ZFS dengan tombol restore, unduh, dan hapus.
- **`KnOsSelector`**: Grid pemilih template OS (Ubuntu 24, Debian 12, Alpine, AlmaLinux, Node.js, Python, Golang, Rust).
- **`KnNodeCard`**: Kartu pemantau kesehatan node cluster Proxmox (CPU, RAM, Uptime, Suhu, Containers).

### 6. Billing & Commerce
- **`KnInvoiceCard`**: Rincian tagihan invoice lengkap dengan rincian layanan, durasi, PPN (11%), kupon diskon, dan status lunas/pending.
- **`KnTopUpPresets`**: Selektor tombol cepat isi ulang saldo akun (Rp 25.000 s/d Rp 1.000.000) + input kustom.
- **`KnPaymentMethodCard`**: Kartu pemilihan metode pembayaran (QRIS Instant, Bank Virtual Account, Saldo Akun).
- **`KnPricingCard`**: Kartu paket harga layanan (Starter, Pro, Enterprise) dengan checklist fitur dan tombol CTA.

### 7. Communication & WhatsApp Gateway
- **`KnWhatsAppDeviceCard`**: Kartu status sesi perangkat WhatsApp API, jumlah pesan terkirim, status webhook, dan pemicu QR scanner.

### 8. Security, Ops & Environment
- **`KnCodeBox`**: Kotak tampilan API Secret Bearer Token dengan fitur sensor sandi (*secret reveal*) dan tombol salin 1-klik.
- **`KnEnvEditor`**: Editor variabel lingkungan `.env` dengan fitur sembunyikan/tampilkan nilai sandi dan tambah baris dinamis.
- **`KnDangerZone`**: Container proteksi aksi berbahaya (Rebuild server, Hancurkan instance) dengan konfirmasi.
- **`KnActivityTimeline`**: Timeline jejak audit dan riwayat aktivitas transaksi / sistem.

---

## 🚀 Menjalankan Living Showcase

Untuk membuka showcase interaktif di browser:

```bash
npm run kanata:dev
```

Untuk mengompilasi build produksi:

```bash
npm run kanata:build
```
