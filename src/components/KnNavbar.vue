<template>
  <header class="sticky top-0 z-40 w-full border-b border-cinema-border bg-cinema-bg/85 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <!-- Logo / Left -->
      <div class="flex items-center gap-8">
        <slot name="brand">
          <div class="flex items-center gap-2.5 font-bold text-lg text-white">
            <div class="w-8 h-8 rounded-xl bg-brand-gradient flex items-center justify-center text-white shadow-kn-glow">
              K
            </div>
            <span>{{ brandName }}</span>
          </div>
        </slot>

        <nav class="hidden md:flex items-center gap-1">
          <slot name="nav"></slot>
        </nav>
      </div>

      <!-- Right Actions -->
      <div class="flex items-center gap-3">
        <slot name="actions"></slot>
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  brandName: { type: String, default: 'Kanata-UI' }
})
</script>
