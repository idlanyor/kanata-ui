<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex bg-black/70 backdrop-blur-sm"
        :class="placementClasses[placement].container"
        @click.self="close"
      >
        <Transition
          enter-active-class="transition duration-300 ease-out transform"
          :enter-from-class="placementClasses[placement].enterFrom"
          enter-to-class="translate-x-0 translate-y-0"
          leave-active-class="transition duration-200 ease-in transform"
          leave-from-class="translate-x-0 translate-y-0"
          :leave-to-class="placementClasses[placement].leaveTo"
        >
          <div
            v-if="modelValue"
            :class="[
              'bg-cinema-card border-cinema-border shadow-2xl flex flex-col h-full w-full',
              placementClasses[placement].border,
              widthClasses[width] || 'max-w-md'
            ]"
          >
            <!-- Header -->
            <div class="px-6 py-4 border-b border-cinema-border flex items-center justify-between">
              <div>
                <h3 class="text-base font-semibold text-white">{{ title }}</h3>
                <p v-if="description" class="text-xs text-kn-muted mt-0.5">{{ description }}</p>
              </div>
              <button
                type="button"
                class="text-kn-muted hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
                @click="close"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <!-- Body -->
            <div class="px-6 py-5 flex-1 overflow-y-auto">
              <slot></slot>
            </div>

            <!-- Footer -->
            <div v-if="$slots.footer" class="px-6 py-4 border-t border-cinema-border bg-cinema-surface/50 flex items-center justify-end gap-3">
              <slot name="footer"></slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  placement: { type: String, default: 'right', validator: (v) => ['left', 'right'].includes(v) },
  width: { type: String, default: 'md', validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v) }
})

const emit = defineEmits(['update:modelValue', 'close'])

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

const placementClasses = {
  right: {
    container: 'justify-end',
    enterFrom: 'translate-x-full',
    leaveTo: 'translate-x-full',
    border: 'border-l'
  },
  left: {
    container: 'justify-start',
    enterFrom: '-translate-x-full',
    leaveTo: '-translate-x-full',
    border: 'border-r'
  }
}

const widthClasses = {
  sm: 'max-w-xs',
  md: 'max-w-sm sm:max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl'
}
</script>
