<template>
  <div class="relative inline-block">
    <div
      :class="[
        'rounded-full overflow-hidden flex items-center justify-center font-bold font-sans select-none border border-cinema-border',
        sizeClasses[size] || sizeClasses.md,
        src ? 'bg-cinema-surface' : 'bg-gradient-to-tr from-brand-700 to-brand-500 text-white'
      ]"
    >
      <img v-if="src" :src="src" :alt="alt" class="w-full h-full object-cover" />
      <span v-else>{{ initials }}</span>
    </div>
    <span
      v-if="status"
      :class="[
        'absolute bottom-0 right-0 rounded-full border-2 border-cinema-bg',
        statusClasses[status] || statusClasses.online,
        statusSizeClasses[size] || statusSizeClasses.md
      ]"
    ></span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  src: { type: String, default: '' },
  name: { type: String, default: '' },
  alt: { type: String, default: 'Avatar' },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['xs', 'sm', 'md', 'lg', 'xl'].includes(v)
  },
  status: {
    type: String,
    default: '',
    validator: (v) => ['', 'online', 'busy', 'offline', 'away'].includes(v)
  }
})

const initials = computed(() => {
  if (!props.name) return '?'
  const parts = props.name.trim().split(' ')
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return props.name.slice(0, 2).toUpperCase()
})

const sizeClasses = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl'
}

const statusSizeClasses = {
  xs: 'w-2 h-2',
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
  lg: 'w-3.5 h-3.5',
  xl: 'w-4.5 h-4.5'
}

const statusClasses = {
  online: 'bg-emerald-500',
  busy: 'bg-red-500',
  away: 'bg-amber-500',
  offline: 'bg-zinc-500'
}
</script>
