<template>
  <div
    :class="[
      'rounded-2xl border transition-all duration-200 text-kn-text flex flex-col',
      variantClasses[variant] || variantClasses.default,
      hoverable ? 'hover:border-zinc-700 hover:shadow-lg hover:-translate-y-0.5' : '',
      glow ? 'shadow-kn-glow' : '',
      padded ? 'p-6' : ''
    ]"
  >
    <!-- Header -->
    <div v-if="$slots.header || title" :class="['flex items-center justify-between border-b border-cinema-border', padded ? '-mx-6 -mt-6 p-6 mb-6' : 'p-5']">
      <slot name="header">
        <div>
          <h3 class="text-base font-semibold text-white">{{ title }}</h3>
          <p v-if="subtitle" class="text-xs text-kn-muted mt-0.5">{{ subtitle }}</p>
        </div>
        <div v-if="$slots.action" class="flex items-center gap-2">
          <slot name="action"></slot>
        </div>
      </slot>
    </div>

    <!-- Body -->
    <div class="flex-1">
      <slot></slot>
    </div>

    <!-- Footer -->
    <div v-if="$slots.footer" :class="['border-t border-cinema-border bg-cinema-surface/40', padded ? '-mx-6 -mb-6 p-4 mt-6 rounded-b-2xl' : 'p-4']">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'surface', 'glass', 'gradient', 'outlined'].includes(v)
  },
  hoverable: { type: Boolean, default: false },
  glow: { type: Boolean, default: false },
  padded: { type: Boolean, default: true }
})

const variantClasses = {
  default: 'bg-cinema-card border-cinema-border shadow-cinema-card',
  surface: 'bg-cinema-surface border-cinema-border shadow-sm',
  glass: 'bg-white/[0.03] backdrop-blur-xl border-white/10 shadow-2xl',
  gradient: 'bg-gradient-to-br from-cinema-card via-cinema-surface to-cinema-card border-cinema-border',
  outlined: 'bg-transparent border-zinc-800'
}
</script>
