<script setup lang="ts">
import { navLinks, siteConfig } from '@/shared/config'
import { AppContainer } from '@/shared/ui'
import { MobileMenuButton, MobileMenuDrawer, useMobileMenu } from '@/features/mobile-nav'

const { isOpen, toggle, close } = useMobileMenu()
</script>

<template>
  <header class="sticky top-0 z-50 bg-emerald-50/80 backdrop-blur-md border-b border-emerald-100/80 transition-all">
    <AppContainer class="h-20 flex items-center justify-between">
      <!-- Logo / Brand -->
      <a href="#" class="flex items-center gap-3 group">
        <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-sm shadow-emerald-200 group-hover:scale-105 transition-transform">
          {{ siteConfig.initials }}
        </div>
        <div class="flex flex-col">
          <span class="font-semibold text-emerald-950 text-base leading-tight group-hover:text-emerald-700 transition-colors">
            {{ siteConfig.name }}
          </span>
          <span class="text-xs text-emerald-600/80 font-medium">{{ siteConfig.role }}</span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-medium text-emerald-900/80 hover:text-emerald-700 transition-colors"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Mobile Menu Button -->
      <MobileMenuButton :is-open="isOpen" @toggle="toggle" />
    </AppContainer>

    <!-- Mobile Navigation Drawer -->
    <MobileMenuDrawer :open="isOpen" @close="close" />
  </header>
</template>
