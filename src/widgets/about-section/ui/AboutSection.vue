<script setup lang="ts">
import { AppContainer, SectionHeading } from '@/shared/ui'
import { advantages } from '../model/advantages'
</script>

<template>
  <section id="about" class="py-16 sm:py-24 bg-stone-50/60 border-t border-b border-emerald-100/60">
    <AppContainer>
      <SectionHeading
        label="О себе"
        title="Превращаю сложные идеи в элегантные решения"
        description="Мой подход основывается на чистом коде, внимании к деталям UI/UX и открытой коммуникации на каждом этапе разработки."
      />

      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="advantage in advantages"
          :key="advantage.title"
          class="bg-white rounded-2xl p-6 border border-emerald-100/80 shadow-sm hover:shadow-md transition-shadow space-y-4"
        >
          <div class="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-xl font-bold">
            {{ advantage.icon }}
          </div>
          <h3 class="text-xl font-semibold text-emerald-950">{{ advantage.title }}</h3>
          <p class="text-sm text-emerald-800/70 leading-relaxed">
            {{ advantage.description }}
          </p>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
