<template>
  <div class="flex flex-col items-center justify-center p-8 text-center border border-dashed border-cinema-border rounded-2xl bg-cinema-card/50">
    <div class="w-14 h-14 rounded-2xl bg-brand/10 border border-brand/20 text-brand-light flex items-center justify-center mb-4">
      <slot name="icon">
        <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
          <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
      </slot>
    </div>

    <h3 class="text-base font-semibold text-white">{{ title }}</h3>
    <p v-if="description" class="text-xs text-kn-text-soft max-w-sm mt-1 mb-5">{{ description }}</p>

    <div v-if="$slots.action">
      <slot name="action"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: 'Belum Ada Data' },
  description: { type: String, default: 'Data atau komponen ini masih kosong saat ini.' }
})
</script>
