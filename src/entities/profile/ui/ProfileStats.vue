<script setup lang="ts">
import type { ProfileStat } from '../model/types'

defineProps<{ stats: ProfileStat[] }>()
</script>

<template>
  <div class="pt-8 border-t border-emerald-200/60 grid grid-cols-3 gap-4 text-center lg:text-left">
    <div v-for="stat in stats" :key="stat.label">
      <div class="text-2xl sm:text-3xl font-bold text-emerald-900">{{ stat.value }}</div>
      <div class="text-xs sm:text-sm text-emerald-700/80">{{ stat.label }}</div>
    </div>
  </div>
</template>
