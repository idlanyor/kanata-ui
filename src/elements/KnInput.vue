<template>
  <div class="w-full flex flex-col gap-1.5">
    <label v-if="label" class="text-xs font-semibold text-kn-text-soft tracking-wider flex items-center justify-between">
      <span>{{ label }}</span>
      <span v-if="required" class="text-brand text-xs">*</span>
    </label>

    <div
      :class="[
        'relative flex items-center transition-all duration-200 border rounded-xl bg-cinema-surface/80 group',
        focused ? 'border-brand ring-2 ring-brand/20' : error ? 'border-red-500 ring-1 ring-red-500/20' : 'border-cinema-border hover:border-zinc-700',
        disabled ? 'opacity-50 cursor-not-allowed bg-zinc-900/40' : ''
      ]"
    >
      <div v-if="$slots.prefix" class="pl-3.5 flex items-center text-kn-muted pointer-events-none group-focus-within:text-brand transition-colors">
        <slot name="prefix"></slot>
      </div>

      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        class="w-full bg-transparent px-3.5 py-2.5 text-sm text-kn-text placeholder-kn-muted focus:outline-none disabled:cursor-not-allowed font-sans"
        @input="$emit('update:modelValue', $event.target.value)"
        @focus="focused = true; $emit('focus', $event)"
        @blur="focused = false; $emit('blur', $event)"
        @keyup.enter="$emit('enter', $event)"
      />

      <div v-if="clearable && modelValue && !disabled" class="pr-2 flex items-center">
        <button
          type="button"
          class="text-kn-muted hover:text-white p-1 rounded-md transition-colors"
          @click="$emit('update:modelValue', '')"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div v-if="$slots.suffix" class="pr-3.5 flex items-center text-kn-muted">
        <slot name="suffix"></slot>
      </div>
    </div>

    <div v-if="error || hint" class="flex items-center text-xs px-1">
      <span v-if="error" class="text-red-400 font-medium">{{ error }}</span>
      <span v-else-if="hint" class="text-kn-muted">{{ hint }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  type: { type: String, default: 'text' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  clearable: { type: Boolean, default: false }
})

defineEmits(['update:modelValue', 'focus', 'blur', 'enter'])

const focused = ref(false)
</script>
