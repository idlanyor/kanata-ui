<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cinema-bg disabled:opacity-50 disabled:cursor-not-allowed select-none rounded-xl',
      sizeClasses[size] || sizeClasses.md,
      variantClasses[variant] || variantClasses.primary,
      glow ? 'shadow-kn-glow' : '',
      block ? 'w-full' : '',
      customClass
    ]"
    @click="$emit('click', $event)"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <slot name="prefix"></slot>
    <slot>{{ label }}</slot>
    <slot name="suffix"></slot>
  </button>
</template>

<script setup>
const props = defineProps({
  label: { type: String, default: '' },
  type: { type: String, default: 'button' },
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'gradient', 'outline', 'ghost', 'danger', 'glass'].includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['xs', 'sm', 'md', 'lg', 'xl'].includes(v)
  },
  glow: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  customClass: { type: String, default: '' }
})

defineEmits(['click'])

const sizeClasses = {
  xs: 'text-xs px-2.5 py-1.5 gap-1.5 rounded-lg',
  sm: 'text-xs px-3.5 py-2 gap-1.5 rounded-lg',
  md: 'text-sm px-4 py-2.5 gap-2 rounded-xl',
  lg: 'text-base px-5 py-3 gap-2.5 rounded-xl',
  xl: 'text-lg px-6 py-3.5 gap-3 rounded-2xl'
}

const variantClasses = {
  primary: 'bg-brand text-white hover:bg-brand-hover active:scale-[0.98] focus:ring-brand shadow-sm',
  secondary: 'bg-cinema-surface hover:bg-cinema-hover text-kn-text border border-cinema-border hover:border-zinc-700 active:scale-[0.98] focus:ring-zinc-600',
  gradient: 'bg-brand-gradient text-white hover:opacity-95 active:scale-[0.98] focus:ring-brand font-semibold shadow-md',
  outline: 'bg-transparent border border-brand/40 text-brand-light hover:bg-brand/10 active:scale-[0.98] focus:ring-brand',
  ghost: 'bg-transparent text-kn-text-soft hover:text-white hover:bg-white/5 active:scale-[0.98] focus:ring-zinc-700',
  danger: 'bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 active:scale-[0.98] focus:ring-red-500',
  glass: 'backdrop-blur-md bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-[0.98] focus:ring-white/20'
}
</script>
