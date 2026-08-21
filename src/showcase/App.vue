<template>
  <div class="min-h-screen bg-cinema-bg text-kn-text flex font-sans selection:bg-brand selection:text-white">
    <!-- Mobile Header Bar -->
    <header class="lg:hidden fixed top-0 left-0 right-0 z-40 h-16 bg-cinema-bg/90 backdrop-blur-md border-b border-cinema-border px-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="p-2 rounded-lg bg-cinema-surface border border-cinema-border text-white hover:bg-white/5"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <i :class="isMobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" class="text-sm"></i>
        </button>
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-brand-gradient flex items-center justify-center font-black text-white text-sm shadow-kn-glow">
            K
          </div>
          <span class="font-bold text-sm text-white">Kanata-UI</span>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="p-2 rounded-lg bg-cinema-surface border border-cinema-border text-white text-xs"
          @click="isPaletteOpen = true"
        >
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
    </header>

    <!-- Mobile Drawer Overlay Backdrop -->
    <div
      v-if="isMobileMenuOpen"
      class="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity"
      @click="isMobileMenuOpen = false"
    ></div>

    <!-- Left Sidebar (Desktop Fixed & Mobile Drawer) -->
    <aside
      :class="[
        'fixed top-0 bottom-0 z-50 w-72 bg-cinema-surface/95 backdrop-blur-xl border-r border-cinema-border flex flex-col transition-transform duration-300 ease-in-out',
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <!-- Sidebar Header -->
      <div class="h-16 px-5 border-b border-cinema-border flex items-center justify-between shrink-0">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center font-black text-white shadow-kn-glow">
            K
          </div>
          <div>
            <div class="flex items-center gap-1.5">
              <span class="font-bold text-sm text-white tracking-wide">Kanata-UI</span>
              <span class="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded bg-brand/15 text-brand-light border border-brand/30">v2.1</span>
            </div>
            <p class="text-[10px] text-kn-muted truncate max-w-[130px]">Ireng Design System</p>
          </div>
        </div>

        <button
          type="button"
          class="lg:hidden text-kn-muted hover:text-white p-1"
          @click="isMobileMenuOpen = false"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <!-- Area Scope Selector (Dedicated Domain Switcher) -->
      <div class="p-3 border-b border-cinema-border shrink-0 space-y-1.5">
        <div class="flex items-center justify-between text-[10px] uppercase tracking-wider font-mono font-bold text-kn-muted px-1">
          <span>Area Routing Scope</span>
          <span class="text-brand-light font-bold">{{ activeAreaScopeLabel }}</span>
        </div>
        <div class="grid grid-cols-4 gap-1 p-1 bg-cinema-card rounded-xl border border-cinema-border text-[11px]">
          <button
            v-for="scope in areaScopes"
            :key="scope.id"
            :title="scope.name"
            :class="[
              'py-1 rounded-lg font-medium transition-all text-center flex flex-col items-center justify-center gap-0.5 select-none',
              currentAreaScope === scope.id
                ? 'bg-brand text-white shadow-kn-glow font-bold'
                : 'text-kn-muted hover:text-white hover:bg-white/5'
            ]"
            @click="setAreaScope(scope.id)"
          >
            <i :class="scope.icon" class="text-xs"></i>
            <span class="text-[9px]">{{ scope.shortLabel }}</span>
          </button>
        </div>
      </div>

      <!-- Quick Command Search Trigger -->
      <div class="p-3 border-b border-cinema-border shrink-0">
        <button
          type="button"
          class="w-full px-3 py-2 rounded-xl bg-cinema-card border border-cinema-border hover:border-zinc-700 text-xs text-kn-muted flex items-center justify-between transition-all group"
          @click="isPaletteOpen = true"
        >
          <span class="flex items-center gap-2 group-hover:text-kn-text transition-colors">
            <i class="fa-solid fa-magnifying-glass text-xs"></i>
            <span>Cari rute / page...</span>
          </span>
          <KnKbd>⌘K</KnKbd>
        </button>
      </div>

      <!-- Sidebar Navigation Groups (Router-Driven) -->
      <nav class="flex-1 overflow-y-auto p-3 space-y-5 scrollbar-thin">
        <div v-for="(group, gIdx) in visibleSidebarGroups" :key="gIdx" class="space-y-1">
          <h5 class="px-3 text-[10px] uppercase tracking-wider font-mono font-bold text-kn-muted">
            {{ group.title }}
          </h5>
          <div class="space-y-0.5 pt-1">
            <router-link
              v-for="item in group.items"
              :key="item.path"
              :to="item.path"
              :class="[
                'w-full px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between text-left select-none no-underline',
                route.path === item.path
                  ? 'bg-brand text-white shadow-kn-glow font-semibold'
                  : 'text-kn-text-soft hover:text-white hover:bg-white/5'
              ]"
              @click="isMobileMenuOpen = false"
            >
              <span class="flex items-center gap-2.5">
                <i :class="item.icon" class="w-4 text-center text-xs"></i>
                <span>{{ item.label }}</span>
              </span>
              <span
                v-if="item.badge"
                class="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded-full bg-white/10"
              >
                {{ item.badge }}
              </span>
            </router-link>
          </div>
        </div>
      </nav>

      <!-- Sidebar Footer: Theme Color Picker -->
      <div class="p-4 border-t border-cinema-border bg-cinema-card/50 shrink-0 space-y-2.5">
        <div class="flex items-center justify-between text-xs">
          <span class="text-[11px] font-medium text-kn-muted flex items-center gap-1.5">
            <i class="fa-solid fa-palette text-brand-light"></i>
            <span>Aksen Tema:</span>
          </span>
          <span class="font-mono text-[10px] text-white font-bold">{{ availableThemes[currentTheme]?.name }}</span>
        </div>

        <div class="grid grid-cols-6 gap-1.5 p-1 bg-cinema-surface rounded-xl border border-cinema-border">
          <button
            v-for="(th, key) in availableThemes"
            :key="key"
            :title="th.name"
            class="h-6 rounded-lg transition-transform hover:scale-110 flex items-center justify-center"
            :style="{ backgroundColor: th.brandHex }"
            @click="setTheme(key)"
          >
            <span v-if="currentTheme === key" class="w-1.5 h-1.5 rounded-full bg-white shadow"></span>
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 lg:pl-72 flex flex-col min-w-0 pt-16 lg:pt-0">
      <!-- Top Content Breadcrumbs Bar (Desktop) -->
      <div class="hidden lg:flex h-16 border-b border-cinema-border bg-cinema-bg/80 backdrop-blur-md px-8 items-center justify-between sticky top-0 z-30">
        <div class="flex items-center gap-2 text-xs">
          <span class="text-kn-muted">Kanata Design System</span>
          <span class="text-kn-muted">/</span>
          <span class="px-2 py-0.5 rounded bg-brand/10 text-brand-light font-mono text-[11px] border border-brand/20">
            {{ activeAreaScopeLabel }} Scope
          </span>
          <span class="text-kn-muted">/</span>
          <span class="text-white font-semibold font-mono">{{ currentRouteTitle }}</span>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-[11px] text-kn-muted font-mono">{{ route.path }}</span>
        </div>
      </div>

      <!-- Main Body Container with Router View -->
      <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 space-y-12 pb-24">
        <!-- Area Philosophy & Persona Banner -->
        <div v-if="currentAreaScope !== 'all'" class="p-5 rounded-2xl bg-gradient-to-r from-cinema-surface to-cinema-card border border-cinema-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/20 text-brand-light font-bold">
                {{ activeAreaScopeData.name }}
              </span>
              <span class="text-xs text-kn-muted font-mono">{{ activeAreaScopeData.target }}</span>
            </div>
            <h3 class="text-base font-bold text-white">{{ activeAreaScopeData.headline }}</h3>
            <p class="text-xs text-kn-text-soft">{{ activeAreaScopeData.description }}</p>
          </div>
          <KnButton size="xs" variant="outline" label="Reset Scope (Lihat Semua)" @click="setAreaScope('all')" />
        </div>

        <!-- Render Router Component -->
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Interactive Command Palette -->
    <KnCommandPalette
      v-model="isPaletteOpen"
      :items="paletteCommands"
      @select="handleCommandSelect"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { themes, applyTheme } from '../tokens/colors.js'
import KnButton from '../elements/KnButton.vue'
import KnKbd from '../elements/KnKbd.vue'
import KnCommandPalette from '../components/KnCommandPalette.vue'

const route = useRoute()
const router = useRouter()

const currentAreaScope = ref('all')
const currentTheme = ref('violet')
const isMobileMenuOpen = ref(false)
const isPaletteOpen = ref(false)
const availableThemes = themes

const setTheme = (key) => {
  currentTheme.value = key
  applyTheme(key)
}

// 4 Dedicated Area Routing Scopes
const areaScopes = [
  { id: 'all', shortLabel: 'All', name: 'Universal Overview', icon: 'fa-solid fa-globe', targetRoute: '/client', headline: 'Universal Component & Token Ecosystem', target: 'Cross-App Shared', description: 'Kompilasi menyeluruh semua token, atomik, molekul, dan blueprint Ireng.' },
  { id: 'landing', shortLabel: 'Landing', name: 'Landing & Public System', icon: 'fa-solid fa-rocket', targetRoute: '/landing', headline: 'Marketing & High-Conversion System', target: 'Public Audience & Prospects', description: 'Fokus pada branding visual memikat, display teks besar, pricing matrix, dan checkout flow.' },
  { id: 'client', shortLabel: 'Client', name: 'Client Dashboard System', icon: 'fa-solid fa-desktop', targetRoute: '/client', headline: 'Developer Self-Service Cloud Dashboard', target: 'Registered Customers & Sysadmins', description: 'Fokus pada kontrol lifecycle server, web shell terminal, invoice payment, dan status WhatsApp.' },
  { id: 'admin', shortLabel: 'Admin', name: 'Admin Operations System', icon: 'fa-solid fa-user-shield', targetRoute: '/admin', headline: 'Data-Dense Operator & Infrastructure Control', target: 'Internal Staff & Platform Admins', description: 'Fokus pada kesehatan node Proxmox, traffic monitoring, manipulasi user, dan audit trail.' }
]

const activeAreaScopeLabel = computed(() => {
  const f = areaScopes.find(s => s.id === currentAreaScope.value)
  return f ? f.name : 'Universal'
})

const activeAreaScopeData = computed(() => {
  return areaScopes.find(s => s.id === currentAreaScope.value) || areaScopes[0]
})

const setAreaScope = (scopeId) => {
  currentAreaScope.value = scopeId
  const target = areaScopes.find(s => s.id === scopeId)
  if (target && target.targetRoute) {
    router.push(target.targetRoute)
  }
}

// Master Route-based Navigation Groups
const allSidebarGroups = [
  {
    title: 'Bedah Halaman (Page Blueprints)',
    items: [
      { path: '/client', label: 'Client Dashboard Area', icon: 'fa-solid fa-desktop', badge: 'Client', scope: 'client' },
      { path: '/landing', label: 'Landing & Marketing Area', icon: 'fa-solid fa-globe', badge: 'Public', scope: 'landing' },
      { path: '/admin', label: 'Admin Operations Panel', icon: 'fa-solid fa-user-shield', badge: 'Admin', scope: 'admin' }
    ]
  },
  {
    title: 'Interactive Dialogs',
    items: [
      { path: '/modals', label: 'Modals & Dialogs Suite', icon: 'fa-solid fa-window-restore', badge: 'Live', scope: 'all' },
      { path: '/overlays', label: 'Drawers, Alerts & Toasts', icon: 'fa-solid fa-layer-group', scope: 'all' }
    ]
  },
  {
    title: 'Design Foundation',
    items: [
      { path: '/tokens', label: 'Tokens & Colors Palette', icon: 'fa-solid fa-palette', scope: 'all' },
      { path: '/elements', label: 'Buttons, Badges & Inputs', icon: 'fa-solid fa-toggle-on', scope: 'all' }
    ]
  },
  {
    title: 'Developer Guide',
    items: [
      { path: '/guide', label: 'AI & Developer Guide', icon: 'fa-solid fa-book', scope: 'all' }
    ]
  }
]

// Dynamically filtered sidebar groups based on active Area Scope
const visibleSidebarGroups = computed(() => {
  if (currentAreaScope.value === 'all') return allSidebarGroups
  
  return allSidebarGroups
    .map(group => {
      const filteredItems = group.items.filter(it => it.scope === 'all' || it.scope === currentAreaScope.value)
      return {
        ...group,
        items: filteredItems
      }
    })
    .filter(group => group.items.length > 0)
})

const currentRouteTitle = computed(() => {
  return route.meta?.title || 'Documentation'
})

const paletteCommands = [
  { label: 'Rute: /client (Client Dashboard System)', path: '/client', shortcut: '1' },
  { label: 'Rute: /landing (Landing & Marketing System)', path: '/landing', shortcut: '2' },
  { label: 'Rute: /admin (Admin Operations System)', path: '/admin', shortcut: '3' },
  { label: 'Rute: /modals (Modals & Dialogs Suite)', path: '/modals', shortcut: 'M' },
  { label: 'Rute: /tokens (Design Tokens & Colors)', path: '/tokens', shortcut: 'T' },
  { label: 'Rute: /elements (Buttons, Badges & Inputs)', path: '/elements', shortcut: 'E' },
  { label: 'Rute: /overlays (Drawers, Alerts & Toasts)', path: '/overlays', shortcut: 'O' },
  { label: 'Rute: /guide (AI & Developer Guide)', path: '/guide', shortcut: 'G' }
]

const handleCommandSelect = (cmd) => {
  if (cmd.path) {
    router.push(cmd.path)
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
