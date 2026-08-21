<template>
  <span
    :class="[
      'inline-flex items-center font-medium rounded-full border transition-colors select-none',
      sizeClasses[size] || sizeClasses.sm,
      variantClasses[variant] || variantClasses.brand
    ]"
  >
    <span
      v-if="dot"
      :class="[
        'rounded-full -ml-0.5 mr-1.5',
        dotSizeClasses[size] || dotSizeClasses.sm,
        dotClasses[variant] || dotClasses.brand,
        pulse ? 'animate-pulse' : ''
      ]"
    ></span>
    <slot>{{ label }}</slot>
  </span>
</template>

<script setup>
const props = defineProps({
  label: { type: String, default: '' },
  variant: {
    type: String,
    default: 'brand',
    validator: (v) => ['brand', 'success', 'warning', 'danger', 'info', 'neutral', 'fuchsia'].includes(v)
  },
  size: {
    type: String,
    default: 'sm',
    validator: (v) => ['xs', 'sm', 'md', 'lg'].includes(v)
  },
  dot: { type: Boolean, default: false },
  pulse: { type: Boolean, default: false }
})

const sizeClasses = {
  xs: 'text-[10px] px-2 py-0.5 gap-1',
  sm: 'text-xs px-2.5 py-0.5 gap-1.5',
  md: 'text-sm px-3 py-1 gap-2',
  lg: 'text-sm px-3.5 py-1.5 gap-2.5 font-semibold'
}

const dotSizeClasses = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3'
}

const variantClasses = {
  brand: 'bg-brand/10 text-brand-light border-brand/30',
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  danger: 'bg-red-500/10 text-red-400 border-red-500/30',
  info: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  neutral: 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60',
  fuchsia: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30'
}

const dotClasses = {
  brand: 'bg-brand',
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  danger: 'bg-red-400',
  info: 'bg-blue-400',
  neutral: 'bg-zinc-400',
  fuchsia: 'bg-fuchsia-400'
}
</script>
