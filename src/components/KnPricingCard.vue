<template>
  <div
    :class="[
      'rounded-2xl border p-6 flex flex-col justify-between gap-6 transition-all duration-200 relative text-kn-text',
      highlighted
        ? 'border-brand bg-cinema-card shadow-kn-glow ring-1 ring-brand/50'
        : 'border-cinema-border bg-cinema-surface hover:border-zinc-700'
    ]"
  >
    <div v-if="popularBadge" class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-brand text-white font-bold text-[10px] uppercase tracking-wider shadow-kn-glow">
      {{ popularBadge }}
    </div>

    <div class="space-y-4">
      <div>
        <h4 class="font-bold text-white text-lg">{{ name }}</h4>
        <p class="text-xs text-kn-muted mt-1">{{ description }}</p>
      </div>

      <div class="flex items-baseline gap-1">
        <span class="text-2xl sm:text-3xl font-extrabold text-white font-mono">{{ priceText }}</span>
        <span class="text-xs text-kn-muted font-sans">/ {{ period }}</span>
      </div>

      <div class="space-y-2.5 pt-2 border-t border-cinema-border">
        <div
          v-for="(feature, idx) in features"
          :key="idx"
          class="flex items-center gap-2.5 text-xs"
        >
          <i class="fa-solid fa-check text-brand-light text-xs shrink-0"></i>
          <span class="text-zinc-300">{{ feature }}</span>
        </div>
      </div>
    </div>

    <KnButton
      :variant="highlighted ? 'gradient' : 'secondary'"
      :label="ctaLabel"
      :glow="highlighted"
      block
      @click="$emit('select')"
    />
  </div>
</template>

<script setup>
import KnButton from '../elements/KnButton.vue'

defineProps({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  priceText: { type: String, required: true },
  period: { type: String, default: 'bulan' },
  features: { type: Array, default: () => [] },
  highlighted: { type: Boolean, default: false },
  popularBadge: { type: String, default: '' },
  ctaLabel: { type: String, default: 'Pilih Paket' }
})

defineEmits(['select'])
</script>
