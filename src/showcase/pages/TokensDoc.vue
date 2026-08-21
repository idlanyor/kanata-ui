<template>
  <div class="space-y-8 text-kn-text">
    <div>
      <span class="text-xs uppercase font-mono px-2 py-0.5 rounded bg-brand/10 text-brand-light border border-brand/20">Design Tokens</span>
      <h2 class="text-2xl font-bold text-white mt-2">Palet Warna & Tokens Dinamis</h2>
      <p class="text-sm text-kn-text-soft mt-1">Sistem token warna dinamis Ireng dengan 6 preset aksen duotone dan skala CSS Variables.</p>
    </div>

    <KnCard title="Active Theme Palette" :subtitle="`Tema Terpilih: ${availableThemes[currentTheme]?.name}`">
      <div class="space-y-4">
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <div
            v-for="(th, key) in availableThemes"
            :key="key"
            :class="[
              'p-3.5 rounded-xl border cursor-pointer transition-all',
              currentTheme === key ? 'border-brand bg-brand/10 shadow-kn-glow' : 'border-cinema-border bg-cinema-surface hover:border-zinc-700'
            ]"
            @click="setTheme(key)"
          >
            <div class="flex items-center gap-2 mb-2">
              <div class="w-4 h-4 rounded-full" :style="{ backgroundColor: th.primary }"></div>
              <span class="text-xs font-bold text-white">{{ th.name }}</span>
            </div>
            <div class="text-[11px] font-mono text-kn-muted flex justify-between">
              <span>{{ th.primary }}</span>
              <span>{{ th.secondary }}</span>
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-cinema-border">
          <h4 class="text-xs uppercase tracking-wider text-kn-muted font-bold mb-3">Color Scale (50 - 950)</h4>
          <div class="grid grid-cols-11 gap-1.5">
            <div
              v-for="(color, idx) in availableThemes[currentTheme]?.scale || []"
              :key="idx"
              class="flex flex-col items-center gap-1 text-[10px] font-mono"
            >
              <div class="w-full h-9 rounded-md border border-white/10" :style="{ backgroundColor: color }"></div>
              <span class="text-kn-muted">{{ [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950][idx] }}</span>
            </div>
          </div>
        </div>
      </div>
    </KnCard>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <KnCard title="Cinema Dark Surfaces" subtitle="Elevasi background Ireng">
        <div class="space-y-2 mt-2">
          <div class="p-3 bg-cinema-bg rounded-lg border border-cinema-border flex items-center justify-between text-xs">
            <span>bg-cinema-bg</span>
            <span class="font-mono text-kn-muted">#050505</span>
          </div>
          <div class="p-3 bg-cinema-surface rounded-lg border border-cinema-border flex items-center justify-between text-xs">
            <span>bg-cinema-surface</span>
            <span class="font-mono text-kn-muted">#101012</span>
          </div>
          <div class="p-3 bg-cinema-card rounded-lg border border-cinema-border flex items-center justify-between text-xs">
            <span>bg-cinema-card</span>
            <span class="font-mono text-kn-muted">#16161a</span>
          </div>
        </div>
      </KnCard>

      <KnCard title="Brand Gradients" subtitle="Duotone Aurora style">
        <div class="space-y-2 mt-2">
          <div class="p-3 bg-brand text-white rounded-lg flex items-center justify-between text-xs font-semibold shadow-kn-glow">
            <span>bg-brand (Primary)</span>
            <span class="font-mono">{{ availableThemes[currentTheme]?.primary }}</span>
          </div>
          <div class="p-3 bg-brand-gradient text-white rounded-lg flex items-center justify-between text-xs font-semibold">
            <span>bg-brand-gradient</span>
            <span class="font-mono">Primary ➔ Secondary</span>
          </div>
          <div class="p-3 bg-brand/10 border border-brand/30 text-brand-light rounded-lg flex items-center justify-between text-xs">
            <span>bg-brand/10 (Soft Pill)</span>
            <span class="font-mono">Alpha Modifier</span>
          </div>
        </div>
      </KnCard>

      <KnCard title="Shadows & Glows" subtitle="Micro-glow effects">
        <div class="space-y-3 mt-2">
          <div class="p-4 rounded-xl bg-cinema-surface border border-cinema-border shadow-kn-glow text-center text-xs font-medium text-brand-light">
            shadow-kn-glow
          </div>
          <div class="p-4 rounded-xl bg-cinema-card border border-cinema-border shadow-cinema-card text-center text-xs font-medium text-white">
            shadow-cinema-card
          </div>
        </div>
      </KnCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import KnCard from '../../components/KnCard.vue'
import { themes, applyTheme } from '../../tokens/colors.js'

const currentTheme = ref('violet')
const availableThemes = themes

const setTheme = (key) => {
  currentTheme.value = key
  applyTheme(key)
}
</script>
