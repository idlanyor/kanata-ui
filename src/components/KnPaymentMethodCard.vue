<template>
  <div
    :class="[
      'p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 select-none',
      selected
        ? 'border-brand bg-brand/10 shadow-kn-glow'
        : 'border-cinema-border bg-cinema-surface hover:border-zinc-700'
    ]"
    @click="$emit('select', id)"
  >
    <div class="flex items-center gap-3.5">
      <div class="w-10 h-10 rounded-lg bg-cinema-card border border-cinema-border flex items-center justify-center text-brand-light text-base shrink-0">
        <i v-if="icon && (icon.includes('fa-') || icon.includes('fa '))" :class="icon"></i>
        <span v-else-if="icon">{{ icon }}</span>
        <i v-else class="fa-solid fa-credit-card"></i>
      </div>
      <div>
        <div class="flex items-center gap-2">
          <span class="font-bold text-white text-sm">{{ name }}</span>
          <span v-if="tag" class="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-white/10 text-brand-light">
            {{ tag }}
          </span>
        </div>
        <p class="text-xs text-kn-muted mt-0.5">{{ description }}</p>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <span v-if="feeText" class="text-xs text-kn-muted font-mono hidden sm:inline">{{ feeText }}</span>
      <div
        :class="[
          'w-5 h-5 rounded-full border flex items-center justify-center transition-all',
          selected ? 'border-brand bg-brand text-white' : 'border-zinc-700 bg-cinema-card'
        ]"
      >
        <span v-if="selected" class="w-2 h-2 rounded-full bg-white"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, default: '' },
  icon: { type: String, default: '' },
  tag: { type: String, default: '' },
  feeText: { type: String, default: 'Bebas Biaya' },
  selected: { type: Boolean, default: false }
})

defineEmits(['select'])
</script>
