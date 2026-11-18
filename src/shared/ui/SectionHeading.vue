<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    title: string
    description?: string
  }>(),
  { description: '' },
)
</script>

<template>
  <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
    <span class="text-xs font-semibold text-emerald-700 uppercase tracking-widest bg-emerald-100/80 px-3 py-1 rounded-full">
      {{ label }}
    </span>
    <h2 class="text-3xl sm:text-4xl font-bold text-emerald-950">
      {{ title }}
    </h2>
    <p v-if="description" class="text-emerald-800/75 text-sm sm:text-base">
      {{ description }}
    </p>
  </div>
</template>
