<template>
  <nav class="flex items-center gap-2 text-xs font-medium text-kn-muted">
    <template v-for="(item, idx) in items" :key="idx">
      <span v-if="idx > 0" class="text-zinc-600">/</span>
      <span
        :class="[
          idx === items.length - 1
            ? 'text-white font-semibold'
            : 'hover:text-kn-text cursor-pointer transition-colors'
        ]"
        @click="$emit('navigate', item)"
      >
        {{ item.label }}
      </span>
    </template>
  </nav>
</template>

<script setup>
defineProps({
  items: { type: Array, default: () => [] }
})

defineEmits(['navigate'])
</script>
