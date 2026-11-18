<script setup lang="ts">
import type { Project } from '../model/types'

defineProps<{ project: Project }>()
</script>

<template>
  <article class="group bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
    <!-- Preview -->
    <div class="relative h-44 bg-gradient-to-br from-emerald-100 via-emerald-50 to-teal-100 flex items-center justify-center overflow-hidden">
      <span class="text-6xl opacity-80 group-hover:scale-110 transition-transform duration-300">{{ project.emoji }}</span>
      <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur text-[11px] font-semibold text-emerald-800">
        {{ project.tag }}
      </span>
    </div>

    <!-- Body -->
    <div class="p-6 flex flex-col flex-grow space-y-3">
      <h3 class="text-lg font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors">
        {{ project.title }}
      </h3>
      <p class="text-sm text-emerald-800/70 leading-relaxed flex-grow">
        {{ project.description }}
      </p>

      <div class="flex flex-wrap gap-1.5 pt-1">
        <span
          v-for="tech in project.tech"
          :key="tech"
          class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-medium border border-emerald-100"
        >
          {{ tech }}
        </span>
      </div>

      <a
        href="#"
        class="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 pt-2"
      >
        Посмотреть кейс
        <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
    </div>
  </article>
</template>
