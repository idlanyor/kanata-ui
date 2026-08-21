<template>
  <nav class="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-3 py-2 rounded-2xl bg-cinema-surface/90 backdrop-blur-xl border border-cinema-border shadow-2xl flex items-center gap-1 sm:gap-2">
    <button
      v-for="item in items"
      :key="item.id || item.label"
      :class="[
        'px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 flex items-center gap-1.5',
        activeId === (item.id || item.label)
          ? 'bg-brand text-white shadow-kn-glow'
          : 'text-kn-text-soft hover:text-white hover:bg-white/5'
      ]"
      @click="$emit('update:activeId', item.id || item.label); $emit('select', item)"
    >
      <span v-if="item.icon" class="text-xs flex items-center justify-center">
        <i v-if="item.icon.includes('fa-') || item.icon.includes('fa ')" :class="item.icon"></i>
        <span v-else>{{ item.icon }}</span>
      </span>
      <span>{{ item.label }}</span>
      <span
        v-if="item.badge"
        class="ml-1 text-[10px] px-1.5 py-0.2 rounded-full bg-red-500 text-white font-bold"
      >
        {{ item.badge }}
      </span>
    </button>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-chart-pie' },
      { id: 'servers', label: 'Servers', icon: 'fa-solid fa-server' },
      { id: 'billing', label: 'Billing', icon: 'fa-solid fa-credit-card' },
      { id: 'tickets', label: 'Tickets', icon: 'fa-solid fa-headset', badge: 2 }
    ]
  },
  activeId: {
    type: String,
    default: 'dashboard'
  }
})

defineEmits(['update:activeId', 'select'])
</script>
