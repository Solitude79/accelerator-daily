<script setup lang="ts">
import type { Profile } from '../model/types'

defineProps<{ profile: Profile }>()
</script>

<template>
  <div class="relative w-full max-w-md">
    <!-- Background decorative frame -->
    <div class="absolute -inset-2 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-3xl blur-xl opacity-70 transform rotate-1"></div>

    <div class="relative bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-xl shadow-emerald-900/5 space-y-6">
      <!-- Avatar Placeholder -->
      <div class="relative mx-auto w-32 h-32 rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center border-4 border-white shadow-md">
        <span class="text-4xl">👨‍💻</span>
      </div>

      <!-- Personal Card Text -->
      <div class="text-center space-y-1">
        <h3 class="text-xl font-bold text-emerald-950">{{ profile.name }}</h3>
        <p class="text-sm font-medium text-emerald-600">{{ profile.role }}</p>
        <p class="text-xs text-emerald-800/70 pt-1">{{ profile.location }}</p>
      </div>

      <!-- Tech Pills -->
      <div class="flex flex-wrap gap-2 justify-center pt-2">
        <span
          v-for="tech in profile.techStack"
          :key="tech"
          class="px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"
        >
          {{ tech }}
        </span>
      </div>
    </div>
  </div>
</template>
