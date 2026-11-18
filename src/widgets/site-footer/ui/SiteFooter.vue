<script setup lang="ts">
import { navLinks, siteConfig } from '@/shared/config'
import { AppContainer } from '@/shared/ui'

const currentYear: number = new Date().getFullYear()
</script>

<template>
  <footer class="bg-emerald-950 text-emerald-100">
    <AppContainer class="py-12">
      <div class="grid md:grid-cols-2 gap-10 pb-10 border-b border-emerald-800/60">
        <!-- Brand -->
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-500 text-emerald-950 flex items-center justify-center font-bold text-lg">
              {{ siteConfig.initials }}
            </div>
            <div>
              <div class="font-semibold text-white">{{ siteConfig.name }}</div>
              <div class="text-xs text-emerald-300/80">{{ siteConfig.role }}</div>
            </div>
          </div>
          <p class="text-sm text-emerald-200/70 leading-relaxed max-w-xs">
            {{ siteConfig.description }}
          </p>
        </div>

        <!-- Navigation -->
        <div class="space-y-4">
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider">Навигация</h4>
          <ul class="space-y-2.5">
            <li v-for="link in navLinks" :key="link.href">
              <a :href="link.href" class="text-sm text-emerald-200/75 hover:text-emerald-300 transition-colors">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom -->
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-300/60">
        <p>© {{ currentYear }} {{ siteConfig.name }}. Все права защищены.</p>
        <p class="flex items-center gap-1.5">
          Сделано с
          <span class="text-emerald-400">♥</span>
          на Vue 3 + Tailwind CSS
        </p>
      </div>
    </AppContainer>
  </footer>
</template>
