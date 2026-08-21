<template>
  <div class="divide-y divide-cinema-border border border-cinema-border rounded-xl overflow-hidden bg-cinema-card">
    <div v-for="(item, idx) in items" :key="idx" class="group">
      <button
        type="button"
        class="w-full px-5 py-4 text-left flex items-center justify-between hover:bg-cinema-surface transition-colors"
        @click="toggle(idx)"
      >
        <span class="font-medium text-sm text-kn-text group-hover:text-white">{{ item.title }}</span>
        <svg
          class="w-4 h-4 text-kn-muted transition-transform duration-200"
          :class="openIndices.includes(idx) ? 'rotate-180 text-brand' : ''"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      <div v-if="openIndices.includes(idx)" class="px-5 pb-4 pt-1 text-sm text-kn-text-soft bg-cinema-surface/30">
        <slot :name="`item-${idx}`" :item="item">
          {{ item.content }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
  multiple: { type: Boolean, default: false }
})

const openIndices = ref([0])

const toggle = (idx) => {
  if (props.multiple) {
    if (openIndices.value.includes(idx)) {
      openIndices.value = openIndices.value.filter((i) => i !== idx)
    } else {
      openIndices.value.push(idx)
    }
  } else {
    openIndices.value = openIndices.value.includes(idx) ? [] : [idx]
  }
}
</script>
