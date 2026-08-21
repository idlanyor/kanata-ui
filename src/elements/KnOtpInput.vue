<template>
  <div class="flex items-center justify-center gap-2 sm:gap-3">
    <input
      v-for="(digit, idx) in length"
      :key="idx"
      :ref="(el) => (inputRefs[idx] = el)"
      type="text"
      inputmode="numeric"
      maxlength="1"
      :value="digits[idx] || ''"
      class="w-10 h-12 sm:w-12 sm:h-14 text-center font-mono text-lg font-bold rounded-xl bg-cinema-surface border border-cinema-border text-white focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/30 transition-all shadow-inner"
      @input="handleInput($event, idx)"
      @keydown="handleKeyDown($event, idx)"
      @paste="handlePaste"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  length: { type: Number, default: 6 },
  modelValue: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue', 'complete'])
const digits = ref(props.modelValue.split(''))
const inputRefs = ref([])

watch(() => props.modelValue, (newVal) => {
  digits.value = newVal.split('')
})

const handleInput = (e, index) => {
  const val = e.target.value.replace(/[^0-9]/g, '')
  digits.value[index] = val.slice(-1)
  const result = digits.value.join('')
  emit('update:modelValue', result)

  if (val && index < props.length - 1) {
    inputRefs.value[index + 1]?.focus()
  }

  if (result.length === props.length) {
    emit('complete', result)
  }
}

const handleKeyDown = (e, index) => {
  if (e.key === 'Backspace' && !digits.value[index] && index > 0) {
    inputRefs.value[index - 1]?.focus()
  }
}

const handlePaste = (e) => {
  e.preventDefault()
  const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, props.length)
  digits.value = pasted.split('')
  const result = digits.value.join('')
  emit('update:modelValue', result)
  if (result.length === props.length) {
    emit('complete', result)
  }
}
</script>
