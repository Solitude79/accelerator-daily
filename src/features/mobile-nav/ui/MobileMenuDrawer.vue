<script setup lang="ts">
import { navLinks } from '@/shared/config'

defineProps<{ open: boolean }>()

defineEmits<{ close: [] }>()
</script>

<template>
  <div v-if="open" class="md:hidden bg-emerald-50 border-b border-emerald-100 px-4 pt-2 pb-6 space-y-3">
    <a
      v-for="link in navLinks"
      :key="link.href"
      :href="link.href"
      @click="$emit('close')"
      class="block px-3 py-2 rounded-md text-base font-medium text-emerald-900 hover:bg-emerald-100/70"
    >
      {{ link.label }}
    </a>
  </div>
</template>
