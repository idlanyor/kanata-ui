<template>
  <div
    class="bg-cinema-card border border-cinema-border rounded-2xl p-5 shadow-cinema-card hover:border-zinc-700 transition-all duration-200 group"
  >
    <div class="flex items-center justify-between">
      <span class="text-xs font-semibold text-kn-text-soft tracking-wider uppercase">{{ label }}</span>
      <div
        v-if="$slots.icon"
        class="w-9 h-9 rounded-xl bg-brand/10 text-brand-light flex items-center justify-center border border-brand/20 group-hover:scale-110 transition-transform"
      >
        <slot name="icon"></slot>
      </div>
    </div>

    <div class="mt-3 flex items-baseline gap-2">
      <span class="text-2xl font-bold tracking-tight text-white">{{ value }}</span>
      <span v-if="unit" class="text-xs text-kn-muted font-medium">{{ unit }}</span>
    </div>

    <div v-if="trend || $slots.footer" class="mt-3 pt-3 border-t border-cinema-border/60 flex items-center justify-between text-xs">
      <slot name="footer">
        <div v-if="trend" class="flex items-center gap-1.5 font-medium" :class="trendIsPositive ? 'text-emerald-400' : 'text-red-400'">
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline v-if="trendIsPositive" points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
            <polyline v-else points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
          </svg>
          <span>{{ trend }}</span>
        </div>
        <span v-if="trendLabel" class="text-kn-muted">{{ trendLabel }}</span>
      </slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  unit: { type: String, default: '' },
  trend: { type: String, default: '' },
  trendLabel: { type: String, default: '' },
  trendIsPositive: { type: Boolean, default: true }
})
</script>
