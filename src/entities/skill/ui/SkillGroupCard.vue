<script setup lang="ts">
import type { SkillGroup } from '../model/types'

defineProps<{ group: SkillGroup }>()
</script>

<template>
  <div class="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-6 space-y-4 hover:border-emerald-200 transition-colors">
    <div class="flex items-center gap-3">
      <span class="text-2xl">{{ group.icon }}</span>
      <h3 class="font-bold text-emerald-950 text-lg">{{ group.title }}</h3>
    </div>

    <div class="space-y-3 pt-2">
      <div v-for="skill in group.items" :key="skill.name" class="space-y-1">
        <div class="flex justify-between text-xs font-semibold text-emerald-900">
          <span>{{ skill.name }}</span>
          <span class="text-emerald-600">{{ skill.level }}%</span>
        </div>
        <div class="w-full h-2 bg-emerald-100/80 rounded-full overflow-hidden">
          <div
            class="h-full bg-emerald-600 rounded-full transition-all duration-500"
            :style="{ width: skill.level + '%' }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>
