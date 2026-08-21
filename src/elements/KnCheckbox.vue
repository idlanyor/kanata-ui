<template>
  <label
    :class="[
      'inline-flex items-center gap-2.5 cursor-pointer select-none text-sm group',
      disabled ? 'opacity-50 cursor-not-allowed' : ''
    ]"
  >
    <div
      :class="[
        'w-5 h-5 rounded-lg border flex items-center justify-center transition-all duration-200',
        modelValue
          ? 'bg-brand border-brand text-white shadow-kn-glow'
          : 'bg-cinema-surface border-cinema-border group-hover:border-zinc-600'
      ]"
      @click="toggle"
    >
      <svg
        v-if="modelValue"
        class="w-3.5 h-3.5 stroke-[2.5]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </div>
    <span class="text-kn-text font-medium group-hover:text-white transition-colors">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: '' },
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'change'])

const toggle = () => {
  if (props.disabled) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>
