<script setup lang="ts">
import type { SocialLink } from '../model/types'

defineProps<{ social: SocialLink }>()
</script>

<template>
  <a
    :href="social.href"
    :aria-label="social.label"
    class="w-10 h-10 rounded-lg bg-emerald-900/70 border border-emerald-800 flex items-center justify-center text-emerald-200 hover:bg-emerald-500 hover:text-emerald-950 hover:border-emerald-400 transition-all duration-200 hover:-translate-y-0.5"
  >
    <span class="text-sm font-semibold">{{ social.short }}</span>
  </a>
</template>
