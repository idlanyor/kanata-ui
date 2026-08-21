<template>
  <label class="inline-flex items-center gap-3 cursor-pointer select-none">
    <div
      :class="[
        'relative inline-flex flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out border border-transparent focus:outline-none',
        modelValue ? 'bg-brand' : 'bg-zinc-800 border-zinc-700',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
        sizes[size].track
      ]"
      @click="toggle"
    >
      <span
        :class="[
          'pointer-events-none inline-block transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
          modelValue ? sizes[size].translate : 'translate-x-0.5',
          sizes[size].thumb
        ]"
      />
    </div>
    <span v-if="label || $slots.default" class="text-sm font-medium text-kn-text">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const sizes = {
  sm: { track: 'h-4 w-7', thumb: 'h-3 w-3 mt-0.5', translate: 'translate-x-3' },
  md: { track: 'h-5 w-10', thumb: 'h-4 w-4 mt-0.5', translate: 'translate-x-5' },
  lg: { track: 'h-6 w-12', thumb: 'h-5 w-5 mt-0.5', translate: 'translate-x-6' },
}

const toggle = () => {
  if (props.disabled) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>
