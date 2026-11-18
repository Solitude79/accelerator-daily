<script setup lang="ts">
import type { ContactChannel } from '../model/types'

defineProps<{ contact: ContactChannel }>()
</script>

<template>
  <a
    :href="contact.href"
    class="flex items-center gap-4 p-4 rounded-xl border border-emerald-100 bg-emerald-50/40 hover:bg-emerald-100/50 hover:border-emerald-200 transition-colors group"
  >
    <div class="w-11 h-11 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-105 transition-transform">
      {{ contact.icon }}
    </div>
    <div>
      <div class="text-xs font-medium text-emerald-700/80">{{ contact.label }}</div>
      <div class="text-sm font-semibold text-emerald-950">{{ contact.value }}</div>
    </div>
  </a>
</template>
