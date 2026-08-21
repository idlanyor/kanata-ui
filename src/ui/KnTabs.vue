<template>
  <div>
    <div class="flex items-center gap-1 border-b border-cinema-border p-1 bg-cinema-surface/50 rounded-xl">
      <button
        v-for="tab in items"
        :key="tab.id || tab.value"
        type="button"
        :class="[
          'flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 select-none',
          modelValue === (tab.id || tab.value)
            ? 'bg-brand text-white shadow-kn-glow'
            : 'text-kn-text-soft hover:text-white hover:bg-white/5'
        ]"
        @click="$emit('update:modelValue', tab.id || tab.value)"
      >
        <component :is="tab.icon" v-if="tab.icon" class="w-4 h-4" />
        <span>{{ tab.label }}</span>
        <span
          v-if="tab.badge"
          class="ml-1 px-1.5 py-0.2 text-[10px] rounded-full bg-white/20 text-white font-bold"
        >
          {{ tab.badge }}
        </span>
      </button>
    </div>

    <div class="mt-4">
      <slot :active="modelValue"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: [String, Number], required: true },
  items: {
    type: Array,
    default: () => []
    // Example: [{ id: 'tab1', label: 'Overview', icon: null, badge: '3' }]
  }
})

defineEmits(['update:modelValue'])
</script>
