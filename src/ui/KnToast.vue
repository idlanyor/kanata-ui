<template>
  <div
    :class="[
      'flex items-start gap-3 p-4 rounded-xl border shadow-xl backdrop-blur-md transition-all duration-300 max-w-sm w-full',
      variantStyles[variant] || variantStyles.info
    ]"
  >
    <div class="flex-shrink-0 mt-0.5">
      <svg v-if="variant === 'success'" class="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <svg v-else-if="variant === 'danger'" class="w-5 h-5 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      </svg>
      <svg v-else-if="variant === 'warning'" class="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>
      <svg v-else class="w-5 h-5 text-brand-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
    </div>

    <div class="flex-1 min-w-0">
      <h4 v-if="title" class="text-sm font-semibold text-white">{{ title }}</h4>
      <p class="text-xs text-kn-text-soft mt-0.5">{{ message }}</p>
    </div>

    <button
      v-if="closable"
      type="button"
      class="text-kn-muted hover:text-white p-1 rounded-md transition-colors"
      @click="$emit('close')"
    >
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: '' },
  message: { type: String, default: '' },
  variant: {
    type: String,
    default: 'info',
    validator: (v) => ['info', 'success', 'warning', 'danger'].includes(v)
  },
  closable: { type: Boolean, default: true }
})

defineEmits(['close'])

const variantStyles = {
  info: 'bg-cinema-card/95 border-brand/40 shadow-kn-glow',
  success: 'bg-cinema-card/95 border-emerald-500/40 shadow-emerald-500/10',
  warning: 'bg-cinema-card/95 border-amber-500/40 shadow-amber-500/10',
  danger: 'bg-cinema-card/95 border-red-500/40 shadow-red-500/10'
}
</script>
