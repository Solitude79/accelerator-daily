<script setup lang="ts">
import { AppContainer } from '@/shared/ui'
import { contacts, ContactLink } from '@/entities/contact'
import { ContactForm } from '@/features/contact-form'
</script>

<template>
  <section id="contact" class="py-16 sm:py-24 bg-white">
    <AppContainer>
      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <!-- Left: info -->
        <div class="space-y-6">
          <span class="inline-block text-xs font-semibold text-emerald-700 uppercase tracking-widest bg-emerald-100/80 px-3 py-1 rounded-full">
            Контакты
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold text-emerald-950 leading-tight">
            Давайте создадим что-то <span class="text-emerald-700">прекрасное</span> вместе
          </h2>
          <p class="text-emerald-800/75 text-sm sm:text-base leading-relaxed">
            Есть идея проекта или нужна помощь с текущим? Напишите мне — я отвечу в течение рабочего дня и предложу решение.
          </p>

          <div class="space-y-3 pt-4">
            <ContactLink
              v-for="contact in contacts"
              :key="contact.label"
              :contact="contact"
            />
          </div>
        </div>

        <!-- Right: form -->
        <ContactForm />
      </div>
    </AppContainer>
  </section>
</template>
