<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border overflow-hidden text-kn-text space-y-4 p-5">
    <div class="flex items-center justify-between">
      <div>
        <h4 class="font-bold text-white text-sm">Environment Variables (.env)</h4>
        <p class="text-xs text-kn-muted mt-0.5">Konfigurasi variabel lingkungan untuk container & aplikasi Docker</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="text-xs text-kn-text-soft hover:text-white px-2.5 py-1 rounded bg-white/5 border border-white/10"
          @click="showAllSecrets = !showAllSecrets"
        >
          <i :class="showAllSecrets ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'" class="mr-1"></i>
          {{ showAllSecrets ? 'Sembunyikan Nilai' : 'Buka Semua' }}
        </button>
        <KnButton size="xs" variant="primary" label="+ Tambah Row" @click="addRow" />
      </div>
    </div>

    <div class="space-y-2 font-mono text-xs">
      <div
        v-for="(item, idx) in localItems"
        :key="idx"
        class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-xl bg-cinema-surface border border-cinema-border/60"
      >
        <div class="flex-1">
          <input
            v-model="item.key"
            type="text"
            placeholder="KEY_NAME"
            class="w-full px-3 py-1.5 rounded-lg bg-cinema-card border border-cinema-border text-brand-light focus:outline-none focus:border-brand text-xs uppercase"
            @input="emitChange"
          />
        </div>
        <div class="text-kn-muted hidden sm:block select-none">=</div>
        <div class="flex-1 relative">
          <input
            v-model="item.value"
            :type="showAllSecrets || item.revealed ? 'text' : 'password'"
            placeholder="value"
            class="w-full px-3 py-1.5 pr-8 rounded-lg bg-cinema-card border border-cinema-border text-white focus:outline-none focus:border-brand text-xs font-sans"
            @input="emitChange"
          />
          <button
            v-if="!showAllSecrets"
            type="button"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 text-kn-muted hover:text-white text-xs"
            @click="item.revealed = !item.revealed"
          >
            <i :class="item.revealed ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
          </button>
        </div>
        <button
          type="button"
          class="text-red-400 hover:text-red-300 p-1.5 text-xs transition-colors self-end sm:self-center"
          title="Hapus variabel"
          @click="removeRow(idx)"
        >
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import KnButton from '../elements/KnButton.vue'

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [
      { key: 'PORT', value: '3000', revealed: true },
      { key: 'NODE_ENV', value: 'production', revealed: true },
      { key: 'DATABASE_URL', value: 'postgres://user:secr3t@10.0.0.4:5432/app', revealed: false },
      { key: 'JWT_SECRET', value: 'ireng_super_secret_jwt_key_9941', revealed: false }
    ]
  }
})

const emit = defineEmits(['update:modelValue'])
const localItems = ref([...props.modelValue])
const showAllSecrets = ref(false)

watch(() => props.modelValue, (newVal) => {
  localItems.value = [...newVal]
})

const addRow = () => {
  localItems.value.push({ key: '', value: '', revealed: true })
  emitChange()
}

const removeRow = (idx) => {
  localItems.value.splice(idx, 1)
  emitChange()
}

const emitChange = () => {
  emit('update:modelValue', localItems.value)
}
</script>
