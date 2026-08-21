<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/75 backdrop-blur-md"
        @click.self="close"
      >
        <div class="w-full max-w-xl bg-cinema-card border border-cinema-border rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <!-- Search Header -->
          <div class="p-4 border-b border-cinema-border flex items-center gap-3">
            <svg class="w-5 h-5 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              ref="searchInput"
              v-model="query"
              type="text"
              class="w-full bg-transparent text-sm text-white placeholder-kn-muted focus:outline-none"
              :placeholder="placeholder"
            />
            <button
              type="button"
              class="text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-400 font-mono"
              @click="close"
            >
              ESC
            </button>
          </div>

          <!-- Items List -->
          <div class="max-h-80 overflow-y-auto p-2 space-y-1">
            <div
              v-for="(item, idx) in filteredItems"
              :key="idx"
              class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm cursor-pointer hover:bg-cinema-surface text-kn-text transition-colors group"
              @click="select(item)"
            >
              <div class="flex items-center gap-3">
                <span class="text-kn-muted group-hover:text-brand transition-colors">
                  <component :is="item.icon" v-if="item.icon" class="w-4 h-4" />
                  <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </span>
                <span>{{ item.label }}</span>
              </div>
              <span v-if="item.shortcut" class="text-xs font-mono text-kn-muted bg-zinc-800/80 px-2 py-0.5 rounded">
                {{ item.shortcut }}
              </span>
            </div>

            <div v-if="filteredItems.length === 0" class="p-8 text-center text-xs text-kn-muted">
              Tidak ada hasil yang cocok dengan "{{ query }}"
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  items: { type: Array, default: () => [] },
  placeholder: { type: String, default: 'Cari aksi, modul, komponen...' }
})

const emit = defineEmits(['update:modelValue', 'select'])

const query = ref('')
const searchInput = ref(null)

const close = () => {
  emit('update:modelValue', false)
  query.value = ''
}

const select = (item) => {
  emit('select', item)
  close()
}

const filteredItems = computed(() => {
  if (!query.value) return props.items
  return props.items.filter((item) => item.label.toLowerCase().includes(query.value.toLowerCase()))
})

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      nextTick(() => {
        searchInput.value?.focus()
      })
    }
  }
)
</script>
