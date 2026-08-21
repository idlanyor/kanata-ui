<template>
  <div class="relative inline-block text-left" v-click-outside="close">
    <div @click="toggle">
      <slot name="trigger">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl bg-cinema-surface border border-cinema-border hover:bg-cinema-hover text-kn-text transition-colors"
        >
          <span>{{ label }}</span>
          <svg class="w-4 h-4 text-kn-muted transition-transform" :class="isOpen ? 'rotate-180' : ''" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </slot>
    </div>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 scale-95 -translate-y-1"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 -translate-y-1"
    >
      <div
        v-if="isOpen"
        :class="[
          'absolute z-50 mt-2 min-w-[12rem] bg-cinema-card border border-cinema-border rounded-xl shadow-2xl py-1.5 focus:outline-none backdrop-blur-md',
          align === 'right' ? 'right-0' : 'left-0'
        ]"
      >
        <slot :close="close"></slot>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  label: { type: String, default: 'Options' },
  align: { type: String, default: 'left', validator: (v) => ['left', 'right'].includes(v) }
})

const isOpen = ref(false)
const toggle = () => { isOpen.value = !isOpen.value }
const close = () => { isOpen.value = false }

// Directive for click outside
const vClickOutside = {
  mounted(el, binding) {
    el._clickOutside = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event)
      }
    }
    document.addEventListener('click', el._clickOutside)
  },
  unmounted(el) {
    document.removeEventListener('click', el._clickOutside)
  }
}
</script>
