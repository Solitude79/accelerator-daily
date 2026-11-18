<script setup lang="ts">
defineProps<{ isOpen: boolean }>()

defineEmits<{ toggle: [] }>()
</script>

<template>
  <button
    type="button"
    @click="$emit('toggle')"
    class="md:hidden p-2 rounded-lg text-emerald-900 hover:bg-emerald-100/60 focus:outline-none"
    aria-label="Toggle menu"
    :aria-expanded="isOpen"
  >
    <svg v-if="!isOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
    <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  </button>
</template>
