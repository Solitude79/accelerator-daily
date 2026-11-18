<script setup lang="ts">
import { AppContainer, SectionHeading } from '@/shared/ui'
import { SkillGroupCard, skillGroups } from '@/entities/skill'
</script>

<template>
  <section id="skills" class="py-16 sm:py-24 bg-white">
    <AppContainer>
      <SectionHeading
        label="Мой стек"
        title="Технологии и инструменты"
        description="Стек, который позволяет быстро собирать надежные и масштабируемые продукты."
      />

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SkillGroupCard
          v-for="group in skillGroups"
          :key="group.title"
          :group="group"
        />
      </div>
    </AppContainer>
  </section>
</template>
