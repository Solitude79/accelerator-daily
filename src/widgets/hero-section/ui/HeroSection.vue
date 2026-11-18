<script setup lang="ts">
import { AppContainer } from '@/shared/ui'
import { ProfileCard, profile, profileStats, ProfileStats } from '@/entities/profile'
</script>

<template>
  <section class="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-emerald-50 via-emerald-50/40 to-stone-50">
    <!-- Decorative subtle background blobs -->
    <div class="absolute top-1/4 -left-20 w-72 h-72 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-10 -right-20 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none"></div>

    <AppContainer class="relative z-10">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <!-- Left content -->
        <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
          <!-- Status Badge -->
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Открыт к новым проектам и предложениям
          </div>

          <!-- Main Heading -->
          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 tracking-tight leading-[1.15]">
            Создаю быстрые и красивые веб-приложения на <span class="text-emerald-700 underline decoration-emerald-300 decoration-wavy decoration-2">Vue 3</span>
          </h1>

          <!-- Subtitle -->
          <p class="text-base sm:text-lg text-emerald-900/75 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
            Привет! Я Frontend-разработчик. Специализируюсь на создании удобных, адаптивных и современно оформленных веб-интерфейсов в эстетичных пастельных тонах.
          </p>

          <!-- Quick Stats -->
          <ProfileStats :stats="profileStats" />
        </div>

        <!-- Right Visual / Card -->
        <div class="lg:col-span-5 flex justify-center">
          <ProfileCard :profile="profile" />
        </div>
      </div>
    </AppContainer>
  </section>
</template>
