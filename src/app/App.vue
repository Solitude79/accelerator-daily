<script setup lang="ts">
import { HomePage } from '@/pages/home'
import { SiteHeader } from '@/widgets/site-header'
import { SiteFooter } from '@/widgets/site-footer'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-stone-50 text-emerald-950 antialiased">
    <SiteHeader />
    <HomePage />
    <SiteFooter />
  </div>
</template>
