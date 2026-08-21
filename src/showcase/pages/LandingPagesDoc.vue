<template>
  <div class="space-y-12 text-kn-text">
    <!-- Section Header -->
    <div class="border-b border-cinema-border pb-6">
      <div class="flex items-center gap-2">
        <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/10 text-brand-light border border-brand/20">
          Landing Page Standardisation
        </span>
        <span class="text-xs text-kn-muted font-mono">• IrengCloud Production Architecture</span>
      </div>
      <h2 class="text-2xl font-bold text-white mt-2">Bedah UI: Landing Page Asli IrengCloud (`LandingPublic.vue`)</h2>
      <p class="text-sm text-kn-text-soft mt-1">
        Dokumentasi 1:1 dari 9 seksi komponen landing page produksi Ireng: Header, Hero Cinematic, Marquee Ticker, Live Stats Counters, Six Primitives Bento Grid, Pricing Matrix, Partners, dan CTA.
      </p>
    </div>

    <!-- Section Navigation Quick Jump -->
    <div class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
      <button
        v-for="sec in landingSections"
        :key="sec.id"
        :class="[
          'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all select-none whitespace-nowrap flex items-center gap-2',
          activeSection === sec.id
            ? 'bg-brand text-white shadow-kn-glow'
            : 'bg-cinema-surface border border-cinema-border text-kn-text-soft hover:text-white hover:border-zinc-700'
        ]"
        @click="activeSection = sec.id"
      >
        <i :class="sec.icon"></i>
        <span>{{ sec.label }}</span>
      </button>
    </div>

    <!-- 1. FULL LANDING PAGE ANATOMY -->
    <div v-if="activeSection === 'all' || activeSection === 'hero'" class="space-y-6">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-white flex items-center gap-2">
          <i class="fa-solid fa-bolt text-brand-light"></i>
          <span>1. Hero Section (`src/components/landing-public/Hero.vue`)</span>
        </h3>
        <span class="text-[11px] font-mono text-kn-muted">7-Col Typography + 5-Col Terminal Live Card</span>
      </div>

      <!-- Real Hero Reproduction -->
      <div class="relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-12 text-slate-100 shadow-2xl">
        <!-- Radial Glows -->
        <div class="pointer-events-none absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-brand/20 blur-[140px]"></div>
        <div class="pointer-events-none absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full bg-fuchsia-600/15 blur-[160px]"></div>

        <div class="relative grid grid-cols-12 gap-6 lg:gap-8 items-center">
          <!-- Left: Big Editorial Title -->
          <div class="col-span-12 lg:col-span-7 space-y-6">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-light">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Proxmox VE + NVMe Gen4 Enterprise</span>
            </div>

            <h1 class="font-sans font-extrabold text-white text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
              Cloud that <br/>
              <span class="bg-gradient-to-r from-cyan-400 via-brand to-fuchsia-400 bg-clip-text text-transparent">
                ships with you.
              </span>
            </h1>

            <p class="text-sm sm:text-base text-slate-400 max-w-lg leading-relaxed">
              Infrastruktur cloud server Indonesia dengan aktivasi instan 90 detik, anti-DDoS, alokasi port NAT publik, dan web console terminal langsung dari browser.
            </p>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#pricing"
                class="inline-flex items-center justify-between gap-4 px-6 py-3 rounded-full bg-brand text-white font-bold text-xs hover:bg-brand-hover shadow-kn-glow transition-all no-underline"
              >
                <span>Lihat Pilihan Server</span>
                <span class="w-7 h-7 rounded-full bg-white text-slate-950 flex items-center justify-center text-xs">
                  <i class="fa-solid fa-arrow-right"></i>
                </span>
              </a>
              <a
                href="#contact"
                class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 text-slate-200 text-xs font-semibold hover:bg-white/5 transition-colors no-underline"
              >
                <i class="fa-brands fa-whatsapp text-emerald-400"></i>
                <span>Konsultasi dengan Tim</span>
              </a>
            </div>

            <!-- Metric Strip -->
            <div class="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
              <div class="flex items-center gap-2">
                <span class="h-1 w-5 bg-emerald-400 rounded-full"></span>
                <span><strong class="text-white">99.98%</strong> Uptime SLA</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="h-1 w-5 bg-cyan-400 rounded-full"></span>
                <span><strong class="text-white">90 Detik</strong> Rata-rata Aktivasi</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="h-1 w-5 bg-fuchsia-400 rounded-full"></span>
                <span><strong class="text-white">24/7</strong> Dukungan Teknis</span>
              </div>
            </div>
          </div>

          <!-- Right: Terminal Mockup Card -->
          <div class="col-span-12 lg:col-span-5">
            <div class="rounded-2xl border border-white/10 bg-slate-900/90 backdrop-blur-xl shadow-2xl overflow-hidden font-mono text-xs text-slate-300">
              <div class="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-slate-950/70">
                <div class="flex items-center gap-1.5">
                  <span class="h-2.5 w-2.5 rounded-full bg-rose-500/80"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-amber-500/80"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-emerald-500/80"></span>
                </div>
                <span class="text-[10px] text-slate-400 uppercase tracking-wider">ireng/ctl · main</span>
                <span class="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> live
                </span>
              </div>
              <div class="p-5 space-y-2 text-[11px] leading-relaxed">
                <div><span class="text-slate-500">$</span> ireng provision <span class="text-brand-light">--tier=production</span></div>
                <div class="text-slate-400">→ checking capacity in <span class="text-white">jkt-cyber</span> · <span class="text-emerald-400 font-bold">ok</span></div>
                <div class="text-slate-400">→ spinning up <span class="text-white">lxc-2084</span> (4 vCPU / 8GB / NVMe)</div>
                <div class="text-slate-400">→ attaching floating IP <span class="text-cyan-400">103.187.146.12</span></div>
                <div class="text-emerald-400 flex items-center gap-1.5 pt-1">
                  <i class="fa-solid fa-circle-check"></i>
                  <span>ready in <strong class="text-white font-bold">87s</strong></span>
                </div>
                <div class="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-[10px]">
                  <div><span class="text-slate-500 block">CPU</span><strong class="text-white text-xs">AMD EPYC</strong></div>
                  <div><span class="text-slate-500 block">IOPS</span><strong class="text-white text-xs">52k</strong></div>
                  <div><span class="text-slate-500 block">NETWORK</span><strong class="text-white text-xs">10 Gbps</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. MARQUEE TICKER SECTION -->
    <div v-if="activeSection === 'all' || activeSection === 'marquee'" class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-white flex items-center gap-2">
          <i class="fa-solid fa-bullhorn text-brand-light"></i>
          <span>2. Marquee Ticker (`src/components/landing-public/Marquee.vue`)</span>
        </h3>
        <span class="text-[11px] font-mono text-kn-muted">Infinite Loop Live Ticker</span>
      </div>

      <div class="border-y border-cinema-border bg-cinema-surface h-12 flex items-center overflow-hidden px-4 rounded-xl">
        <div class="flex items-center gap-8 text-xs font-mono text-kn-text-soft whitespace-nowrap overflow-x-auto scrollbar-none">
          <span class="flex items-center gap-2 text-emerald-400"><i class="fa-solid fa-bolt"></i> <strong>Provisioning otomatis &lt; 90 detik</strong></span>
          <span class="text-kn-muted">•</span>
          <span class="flex items-center gap-2 text-brand-light"><i class="fa-solid fa-shield-halved"></i> <strong>Anti-DDoS Voxility 500Gbps</strong></span>
          <span class="text-kn-muted">•</span>
          <span class="flex items-center gap-2 text-cyan-400"><i class="fa-brands fa-docker"></i> <strong>Docker Nesting &amp; Port Forwarding Ready</strong></span>
          <span class="text-kn-muted">•</span>
          <span class="flex items-center gap-2 text-amber-400"><i class="fa-solid fa-headset"></i> <strong>Dukungan Engineer 24/7</strong></span>
        </div>
      </div>
    </div>

    <!-- 3. LIVE STATS SECTION -->
    <div v-if="activeSection === 'all' || activeSection === 'stats'" class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-white flex items-center gap-2">
          <i class="fa-solid fa-chart-simple text-brand-light"></i>
          <span>3. Live Stats Counters (`src/components/landing-public/Stats.vue`)</span>
        </h3>
        <span class="text-[11px] font-mono text-kn-muted">Platform Operational Metrics</span>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-1">
          <span class="text-xs text-kn-muted font-mono uppercase">Uptime 90 Hari</span>
          <div class="text-2xl sm:text-3xl font-extrabold text-white font-mono">99.98%</div>
          <p class="text-[11px] text-emerald-400 flex items-center gap-1">
            <i class="fa-solid fa-arrow-trend-up"></i> SLA Terjamin
          </p>
        </div>
        <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-1">
          <span class="text-xs text-kn-muted font-mono uppercase">Server Aktif</span>
          <div class="text-2xl sm:text-3xl font-extrabold text-white font-mono">500+</div>
          <p class="text-[11px] text-brand-light">LXC, KVM &amp; Apps</p>
        </div>
        <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-1">
          <span class="text-xs text-kn-muted font-mono uppercase">Throughput Port</span>
          <div class="text-2xl sm:text-3xl font-extrabold text-white font-mono">10 Gbps</div>
          <p class="text-[11px] text-cyan-400">Direct IIX &amp; OpenIXP</p>
        </div>
        <div class="p-5 rounded-2xl bg-cinema-surface border border-cinema-border space-y-1">
          <span class="text-xs text-kn-muted font-mono uppercase">Datacenter Region</span>
          <div class="text-2xl sm:text-3xl font-extrabold text-white font-mono">2 Lokasi</div>
          <p class="text-[11px] text-fuchsia-400">Jakarta &amp; Singapore</p>
        </div>
      </div>
    </div>

    <!-- 4. SIX PRIMITIVES FEATURES (BENTO GRID) -->
    <div v-if="activeSection === 'all' || activeSection === 'features'" class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-white flex items-center gap-2">
          <i class="fa-solid fa-layer-group text-brand-light"></i>
          <span>4. Six Primitives Bento Grid (`src/components/landing-public/Features.vue`)</span>
        </h3>
        <span class="text-[11px] font-mono text-kn-muted">"Six Primitives. One Platform."</span>
      </div>

      <div class="grid grid-cols-12 gap-4">
        <!-- Feature 01: KVM (7 Col) -->
        <div class="col-span-12 lg:col-span-7 rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div class="flex items-start justify-between">
            <div>
              <span class="text-xs font-mono uppercase text-brand-light font-bold">01 • Virtualization</span>
              <h4 class="text-2xl font-extrabold text-white mt-2">VPS KVM Full Isolation</h4>
              <p class="text-xs text-slate-400 mt-1 max-w-md">Kernel independen, dedicated public IPv4, dukungan custom ISO, dan akses web console noVNC.</p>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand-light text-xl">
              <i class="fa-solid fa-server"></i>
            </div>
          </div>
          <div class="flex items-center gap-2 text-xs font-mono text-emerald-400">
            <i class="fa-solid fa-check"></i> AMD EPYC 7763 Dedicated vCPU
          </div>
        </div>

        <!-- Feature 02: LXC (5 Col) -->
        <div class="col-span-12 lg:col-span-5 rounded-3xl bg-cinema-surface border border-cinema-border p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div class="flex items-start justify-between">
            <div>
              <span class="text-xs font-mono uppercase text-cyan-400 font-bold">02 • Containerization</span>
              <h4 class="text-2xl font-extrabold text-white mt-2">LXC Compute</h4>
              <p class="text-xs text-kn-muted mt-1">Boot &lt; 5 detik, overhead CPU mendekati 0%, hemat biaya, dan alokasi port forwarding fleksibel.</p>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">
              <i class="fa-brands fa-linux"></i>
            </div>
          </div>
          <div class="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <i class="fa-solid fa-bolt"></i> Mulai dari Rp 9.000 / bln
          </div>
        </div>

        <!-- Feature 03: Automated Backups (4 Col) -->
        <div class="col-span-12 sm:col-span-6 lg:col-span-4 rounded-3xl bg-cinema-surface border border-cinema-border p-6 space-y-3">
          <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-lg">
            <i class="fa-solid fa-box-archive"></i>
          </div>
          <span class="text-[10px] font-mono uppercase text-amber-400 font-bold">03 • Reliability</span>
          <h4 class="text-base font-bold text-white">ZFS Automated Snapshots</h4>
          <p class="text-xs text-kn-muted">Snapshot harian otomatis dengan retensi data dan restore 1-klik tanpa downtime.</p>
        </div>

        <!-- Feature 04: Reverse Proxy Domains (4 Col) -->
        <div class="col-span-12 sm:col-span-6 lg:col-span-4 rounded-3xl bg-cinema-surface border border-cinema-border p-6 space-y-3">
          <div class="w-10 h-10 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 text-lg">
            <i class="fa-solid fa-globe"></i>
          </div>
          <span class="text-[10px] font-mono uppercase text-fuchsia-400 font-bold">04 • Routing</span>
          <h4 class="text-base font-bold text-white">Auto-SSL Domain Mapping</h4>
          <p class="text-xs text-kn-muted">Hubungkan domain kustom langsung ke container dengan proteksi Caddy &amp; Cloudflare CDN.</p>
        </div>

        <!-- Feature 05: WhatsApp API Gateway (4 Col) -->
        <div class="col-span-12 sm:col-span-12 lg:col-span-4 rounded-3xl bg-cinema-surface border border-cinema-border p-6 space-y-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-lg">
            <i class="fa-brands fa-whatsapp"></i>
          </div>
          <span class="text-[10px] font-mono uppercase text-emerald-400 font-bold">05 • Messaging</span>
          <h4 class="text-base font-bold text-white">WhatsApp API Gateway</h4>
          <p class="text-xs text-kn-muted">Kirim notifikasi server otomatis langsung ke nomor WhatsApp dengan webhook multi-device.</p>
        </div>
      </div>
    </div>

    <!-- 5. PRICING MATRIX TABLE SECTION -->
    <div v-if="activeSection === 'all' || activeSection === 'pricing'" class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-white flex items-center gap-2">
          <i class="fa-solid fa-tags text-brand-light"></i>
          <span>5. Pricing Matrix (`src/components/landing-public/Pricing.vue`)</span>
        </h3>
        <span class="text-[11px] font-mono text-kn-muted">"Mulai dari 9rb. Bayar sesuai yang dipakai."</span>
      </div>

      <div class="space-y-3">
        <!-- LXC Pricing Row -->
        <div class="p-6 rounded-2xl bg-cinema-surface border border-cinema-border hover:border-zinc-700 transition-all grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div class="md:col-span-5 space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold">LXC · 01</span>
              <span class="text-xs text-kn-muted font-mono">Ultra-lightweight Linux</span>
            </div>
            <h4 class="text-xl font-bold text-white">LXC Compute Container</h4>
            <p class="text-xs text-kn-muted">Ideal untuk bot, background workers, REST API, dan microservices.</p>
          </div>
          <div class="md:col-span-4 font-mono text-xs text-kn-text-soft space-y-1">
            <div>• 1-4 vCPU AMD EPYC</div>
            <div>• 512MB - 8GB RAM ECC</div>
            <div>• 10GB - 80GB NVMe Gen4</div>
          </div>
          <div class="md:col-span-3 text-right">
            <span class="text-xs text-kn-muted block">Mulai dari</span>
            <div class="text-2xl font-bold text-white font-mono">Rp 9.000<span class="text-xs text-kn-muted font-sans font-normal"> /bln</span></div>
          </div>
        </div>

        <!-- KVM Pricing Row -->
        <div class="p-6 rounded-2xl bg-cinema-surface border border-brand/40 bg-brand/5 shadow-kn-glow grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div class="md:col-span-5 space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-brand/20 text-brand-light border border-brand/30 font-bold">KVM · 02 (Best Seller)</span>
              <span class="text-xs text-brand-light font-mono">Full Virtualization</span>
            </div>
            <h4 class="text-xl font-bold text-white">KVM Dedicated VM</h4>
            <p class="text-xs text-kn-muted">Akses root penuh, kernel independen, dan dedicated public IPv4 bersih.</p>
          </div>
          <div class="md:col-span-4 font-mono text-xs text-kn-text-soft space-y-1">
            <div>• 1-8 vCPU Dedicated</div>
            <div>• 2GB - 32GB RAM ECC</div>
            <div>• Dedicated Clean IPv4 Address</div>
          </div>
          <div class="md:col-span-3 text-right">
            <span class="text-xs text-kn-muted block">Mulai dari</span>
            <div class="text-2xl font-bold text-brand-light font-mono">Rp 45.000<span class="text-xs text-kn-muted font-sans font-normal"> /bln</span></div>
          </div>
        </div>

        <!-- WhatsApp Gateway Row -->
        <div class="p-6 rounded-2xl bg-cinema-surface border border-cinema-border hover:border-zinc-700 transition-all grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div class="md:col-span-5 space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">WA · 03</span>
              <span class="text-xs text-kn-muted font-mono">Messaging Gateway</span>
            </div>
            <h4 class="text-xl font-bold text-white">WhatsApp API Session</h4>
            <p class="text-xs text-kn-muted">Integrasi notifikasi invoice, auth OTP, dan webhook bot tanpa ribet.</p>
          </div>
          <div class="md:col-span-4 font-mono text-xs text-kn-text-soft space-y-1">
            <div>• Multi-device Webhook</div>
            <div>• Unlimited Message Dispatch</div>
            <div>• Auto Re-pair Session</div>
          </div>
          <div class="md:col-span-3 text-right">
            <span class="text-xs text-kn-muted block">Mulai dari</span>
            <div class="text-2xl font-bold text-white font-mono">Rp 15.000<span class="text-xs text-kn-muted font-sans font-normal"> /bln</span></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 6. CTA & FOOTER BANNER SECTION -->
    <div v-if="activeSection === 'all' || activeSection === 'cta'" class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-white flex items-center gap-2">
          <i class="fa-solid fa-bullseye text-brand-light"></i>
          <span>6. Call to Action (`src/components/landing-public/CTA.vue`)</span>
        </h3>
        <span class="text-[11px] font-mono text-kn-muted">Bottom Conversion Anchor</span>
      </div>

      <div class="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-brand/20 via-cinema-surface to-cinema-card border border-brand/30 text-center space-y-6 relative overflow-hidden">
        <div class="max-w-xl mx-auto space-y-2">
          <h3 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Siap Meluncurkan Server Anda?</h3>
          <p class="text-xs sm:text-sm text-kn-text-soft">Deploy VPS pertama Anda dalam 90 detik dengan jaminan uptime 99.98% dan dukungan penuh dari tim teknis.</p>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <KnButton variant="gradient" label="Daftar & Order Sekarang" glow>
            <template #prefix><i class="fa-solid fa-rocket mr-1"></i></template>
          </KnButton>
          <KnButton variant="outline" label="Hubungi WhatsApp Support">
            <template #prefix><i class="fa-brands fa-whatsapp mr-1 text-emerald-400"></i></template>
          </KnButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import KnButton from '../../elements/KnButton.vue'

const activeSection = ref('all')

const landingSections = [
  { id: 'all', label: 'Seluruh Landing Page', icon: 'fa-solid fa-layer-group' },
  { id: 'hero', label: '1. Hero Section', icon: 'fa-solid fa-bolt' },
  { id: 'marquee', label: '2. Marquee Ticker', icon: 'fa-solid fa-bullhorn' },
  { id: 'stats', label: '3. Live Stats', icon: 'fa-solid fa-chart-simple' },
  { id: 'features', label: '4. Six Primitives (Bento)', icon: 'fa-solid fa-cube' },
  { id: 'pricing', label: '5. Pricing Matrix', icon: 'fa-solid fa-tags' },
  { id: 'cta', label: '6. CTA Conversion', icon: 'fa-solid fa-bullseye' }
]
</script>
