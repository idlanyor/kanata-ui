<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border p-5 text-kn-text space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h4 class="font-bold text-white text-sm">Pilih Nominal Top-Up Saldo</h4>
        <p class="text-xs text-kn-muted mt-0.5">Saldo akun dapat digunakan untuk perpanjangan otomatis dan pembelian instan</p>
      </div>
      <span class="text-xs font-mono text-brand-light font-bold">
        {{ formatIdr(modelValue) }}
      </span>
    </div>

    <!-- Quick Presets Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <button
        v-for="amt in presets"
        :key="amt"
        type="button"
        :class="[
          'p-3 rounded-xl border text-center font-mono text-xs font-bold transition-all select-none flex flex-col items-center justify-center gap-1',
          modelValue === amt
            ? 'border-brand bg-brand/15 text-brand-light shadow-kn-glow'
            : 'border-cinema-border bg-cinema-surface text-kn-text hover:border-zinc-700 hover:text-white'
        ]"
        @click="$emit('update:modelValue', amt)"
      >
        <span>{{ formatIdr(amt) }}</span>
        <span v-if="amt >= 250000" class="text-[9px] uppercase font-sans text-emerald-400 font-normal">Bonus +2%</span>
      </button>
    </div>

    <!-- Custom Amount Input -->
    <div class="pt-2 border-t border-cinema-border/60">
      <label class="text-xs text-kn-muted block mb-1.5 font-sans">Atau Masukkan Nominal Kustom (Min. Rp 10.000):</label>
      <div class="relative">
        <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-kn-muted">Rp</span>
        <input
          type="number"
          :value="modelValue"
          min="10000"
          step="5000"
          class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cinema-surface border border-cinema-border text-white font-mono text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          @input="$emit('update:modelValue', Number($event.target.value))"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: Number, default: 50000 },
  presets: {
    type: Array,
    default: () => [25000, 50000, 100000, 250000, 500000, 1000000]
  }
})

defineEmits(['update:modelValue'])

const formatIdr = (val) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val || 0)
}
</script>
