<script setup lang="ts">
import { AppContainer, SectionHeading } from '@/shared/ui'
import { ProjectCard, projects } from '@/entities/project'
</script>

<template>
  <section id="projects" class="py-16 sm:py-24 bg-stone-50/60 border-t border-emerald-100/60">
    <AppContainer>
      <SectionHeading
        label="Портфолио"
        title="Избранные проекты"
        description="Несколько работ, которыми я особенно горжусь. Каждая — с фокусом на скорость, удобство и аккуратный дизайн."
      />

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProjectCard
          v-for="project in projects"
          :key="project.title"
          :project="project"
        />
      </div>
    </AppContainer>
  </section>
</template>
