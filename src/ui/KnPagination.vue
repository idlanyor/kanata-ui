<template>
  <div class="flex items-center gap-1.5 text-sm select-none">
    <button
      type="button"
      :disabled="currentPage <= 1"
      class="p-2 rounded-lg border border-cinema-border bg-cinema-surface hover:bg-cinema-hover disabled:opacity-40 disabled:cursor-not-allowed text-kn-text transition-colors"
      @click="$emit('change', currentPage - 1)"
    >
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>

    <div class="flex items-center gap-1">
      <button
        v-for="page in totalPages"
        :key="page"
        type="button"
        :class="[
          'w-8 h-8 rounded-lg font-medium text-xs flex items-center justify-center transition-all',
          currentPage === page
            ? 'bg-brand text-white shadow-kn-glow'
            : 'border border-cinema-border bg-cinema-surface text-kn-text hover:bg-cinema-hover'
        ]"
        @click="$emit('change', page)"
      >
        {{ page }}
      </button>
    </div>

    <button
      type="button"
      :disabled="currentPage >= totalPages"
      class="p-2 rounded-lg border border-cinema-border bg-cinema-surface hover:bg-cinema-hover disabled:opacity-40 disabled:cursor-not-allowed text-kn-text transition-colors"
      @click="$emit('change', currentPage + 1)"
    >
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>
  </div>
</template>

<script setup>
defineProps({
  currentPage: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 }
})

defineEmits(['change'])
</script>
