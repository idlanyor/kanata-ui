<template>
  <aside
    :class="[
      'h-screen sticky top-0 border-r border-cinema-border bg-cinema-surface/60 flex flex-col justify-between transition-all duration-300',
      collapsed ? 'w-20' : 'w-64'
    ]"
  >
    <!-- Header -->
    <div>
      <div class="h-16 flex items-center justify-between px-5 border-b border-cinema-border">
        <div v-if="!collapsed" class="flex items-center gap-2 font-bold text-white tracking-wide">
          <div class="w-7 h-7 rounded-lg bg-brand-gradient flex items-center justify-center text-xs">
            K
          </div>
          <span>{{ title }}</span>
        </div>
        <div v-else class="mx-auto w-7 h-7 rounded-lg bg-brand-gradient flex items-center justify-center text-xs font-bold text-white">
          K
        </div>

        <button
          type="button"
          class="text-kn-muted hover:text-white p-1.5 rounded-lg hover:bg-white/5"
          @click="$emit('update:collapsed', !collapsed)"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline v-if="collapsed" points="9 18 15 12 9 6"></polyline>
            <polyline v-else points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
      </div>

      <!-- Navigation -->
      <nav class="p-3 space-y-1 overflow-y-auto">
        <slot name="nav"></slot>
      </nav>
    </div>

    <!-- Bottom User Area -->
    <div class="p-4 border-t border-cinema-border">
      <slot name="footer"></slot>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  title: { type: String, default: 'Kanata System' },
  collapsed: { type: Boolean, default: false }
})

defineEmits(['update:collapsed'])
</script>
