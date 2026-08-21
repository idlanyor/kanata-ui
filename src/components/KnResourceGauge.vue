<template>
  <div class="rounded-2xl bg-cinema-surface border border-cinema-border p-4 space-y-3">
    <div class="flex items-center justify-between text-xs">
      <span class="text-kn-muted font-medium">{{ label }}</span>
      <span class="text-white font-mono font-bold">{{ valueText || `${value}%` }}</span>
    </div>

    <!-- Progress Track -->
    <div class="h-2 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
      <div
        :class="['h-full rounded-full transition-all duration-500', colorClass]"
        :style="{ width: `${Math.min(100, Math.max(0, percent))}%` }"
      ></div>
    </div>

    <div v-if="subtext" class="flex items-center justify-between text-[11px] text-kn-text-soft">
      <span>{{ subtext }}</span>
      <span v-if="max" class="font-mono text-kn-muted">Max: {{ max }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: Number, default: 0 },
  valueText: { type: String, default: '' },
  percent: { type: Number, default: 0 },
  max: { type: String, default: '' },
  subtext: { type: String, default: '' },
  variant: {
    type: String,
    default: 'brand',
    validator: (v) => ['brand', 'fuchsia', 'success', 'warning', 'danger', 'auto'].includes(v)
  }
})

const colorClass = computed(() => {
  if (props.variant === 'auto') {
    if (props.percent > 90) return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
    if (props.percent > 75) return 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]'
    return 'bg-brand shadow-kn-glow'
  }
  if (props.variant === 'fuchsia') return 'bg-brand-fuchsia'
  if (props.variant === 'success') return 'bg-emerald-500'
  if (props.variant === 'warning') return 'bg-amber-500'
  if (props.variant === 'danger') return 'bg-red-500'
  return 'bg-brand shadow-kn-glow'
})
</script>
