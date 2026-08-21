<template>
  <div class="rounded-2xl bg-cinema-card border border-cinema-border p-5 transition-all duration-200 hover:border-zinc-700 hover:shadow-cinema-card text-kn-text flex flex-col justify-between gap-4">
    <!-- Header: Name, Type, Status -->
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2">
          <h4 class="font-bold text-white text-base truncate">{{ name }}</h4>
          <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-kn-text-soft">
            {{ serverType }}
          </span>
        </div>
        <p class="text-xs text-kn-muted mt-1 font-mono flex items-center gap-2">
          <span>{{ ip || '103.187.146.xxx' }}</span>
          <span v-if="location" class="inline-flex items-center gap-1.5 text-[11px] text-kn-text-soft">
            <i class="fa-solid fa-location-dot text-brand-light text-[10px]"></i> {{ location }}
          </span>
        </p>
      </div>

      <KnBadge
        :variant="statusVariant"
        :label="status"
        dot
        :pulse="status === 'running' || status === 'active'"
      />
    </div>

    <!-- Resource Gauges (Mini) -->
    <div v-if="cpu !== undefined || ram !== undefined || disk !== undefined" class="space-y-2 py-2 border-y border-cinema-border/60">
      <div v-if="cpu !== undefined" class="space-y-1">
        <div class="flex justify-between text-[11px]">
          <span class="text-kn-muted">CPU Load</span>
          <span class="text-white font-mono">{{ cpu }}%</span>
        </div>
        <div class="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <div
            class="h-full bg-brand transition-all duration-300 rounded-full"
            :style="{ width: `${Math.min(100, Math.max(0, cpu))}%` }"
          ></div>
        </div>
      </div>

      <div v-if="ram !== undefined" class="space-y-1">
        <div class="flex justify-between text-[11px]">
          <span class="text-kn-muted">RAM</span>
          <span class="text-white font-mono">{{ ramText || `${ram}%` }}</span>
        </div>
        <div class="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <div
            class="h-full bg-brand-fuchsia transition-all duration-300 rounded-full"
            :style="{ width: `${Math.min(100, Math.max(0, ram))}%` }"
          ></div>
        </div>
      </div>
    </div>

    <!-- Actions Footer -->
    <div class="flex items-center justify-between gap-2 pt-1">
      <div class="flex items-center gap-1.5">
        <KnButton
          size="xs"
          variant="outline"
          :disabled="loading"
          @click="$emit('start')"
        >
          Start
        </KnButton>
        <KnButton
          size="xs"
          variant="outline"
          :disabled="loading"
          @click="$emit('restart')"
        >
          Restart
        </KnButton>
        <KnButton
          size="xs"
          variant="ghost"
          class="text-red-400 hover:text-red-300"
          :disabled="loading"
          @click="$emit('stop')"
        >
          Stop
        </KnButton>
      </div>

      <KnButton
        size="xs"
        variant="secondary"
        label="Manage"
        @click="$emit('manage')"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import KnBadge from '../elements/KnBadge.vue'
import KnButton from '../elements/KnButton.vue'

const props = defineProps({
  name: { type: String, required: true },
  serverType: { type: String, default: 'LXC' },
  status: { type: String, default: 'running' },
  ip: { type: String, default: '' },
  location: { type: String, default: 'ID - Jakarta' },
  cpu: { type: Number, default: undefined },
  ram: { type: Number, default: undefined },
  ramText: { type: String, default: '' },
  disk: { type: Number, default: undefined },
  loading: { type: Boolean, default: false }
})

defineEmits(['start', 'stop', 'restart', 'manage'])

const statusVariant = computed(() => {
  const s = props.status.toLowerCase()
  if (s === 'running' || s === 'active' || s === 'online') return 'success'
  if (s === 'stopped' || s === 'offline') return 'neutral'
  if (s === 'warning' || s === 'rebuilding' || s === 'provisioning') return 'warning'
  if (s === 'suspended' || s === 'error' || s === 'failed') return 'danger'
  return 'brand'
})
</script>
