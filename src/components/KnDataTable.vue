<template>
  <div class="w-full overflow-hidden border border-cinema-border rounded-2xl bg-cinema-card">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-kn-text border-collapse">
        <thead class="bg-cinema-surface/80 border-b border-cinema-border text-xs uppercase font-semibold text-kn-text-soft tracking-wider">
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              :class="['px-5 py-3.5 select-none', col.headerClass || '']"
              @click="col.sortable ? handleSort(col.key) : null"
            >
              <div class="flex items-center gap-2" :class="col.sortable ? 'cursor-pointer hover:text-white' : ''">
                <span>{{ col.label }}</span>
                <svg v-if="col.sortable" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path v-if="sortKey === col.key && sortDir === 'asc'" d="M12 19V5M5 12l7-7 7 7"/>
                  <path v-else-if="sortKey === col.key && sortDir === 'desc'" d="M12 5v14m-7-7 7 7 7-7"/>
                  <path v-else d="M8 9l4-4 4 4m0 6l-4 4-4-4"/>
                </svg>
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-cinema-border">
          <tr
            v-for="(row, idx) in sortedData"
            :key="row.id || idx"
            class="hover:bg-cinema-surface/50 transition-colors group"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              :class="['px-5 py-4', col.cellClass || '']"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="idx">
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>
          <tr v-if="sortedData.length === 0">
            <td :colspan="columns.length" class="px-5 py-12 text-center text-kn-muted">
              <slot name="empty">
                <div class="flex flex-col items-center justify-center gap-2">
                  <svg class="w-8 h-8 text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                  <p class="text-sm">Tidak ada data ditemukan</p>
                </div>
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Footer / Pagination -->
    <div v-if="$slots.footer" class="px-5 py-3.5 border-t border-cinema-border bg-cinema-surface/40 flex items-center justify-between">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  columns: { type: Array, required: true },
  data: { type: Array, default: () => [] }
})

const sortKey = ref('')
const sortDir = ref('asc')

const handleSort = (key) => {
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortDir.value = 'asc'
  }
}

const sortedData = computed(() => {
  if (!sortKey.value) return props.data
  return [...props.data].sort((a, b) => {
    let valA = a[sortKey.value]
    let valB = b[sortKey.value]
    if (typeof valA === 'string') valA = valA.toLowerCase()
    if (typeof valB === 'string') valB = valB.toLowerCase()
    if (valA < valB) return sortDir.value === 'asc' ? -1 : 1
    if (valA > valB) return sortDir.value === 'asc' ? 1 : -1
    return 0
  })
})
</script>
