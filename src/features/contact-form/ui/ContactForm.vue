<script setup lang="ts">
import { useContactForm } from '../model/useContactForm'

const { fields, sent, submit } = useContactForm()
</script>

<template>
  <div class="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-6 sm:p-8 shadow-sm">
    <form @submit.prevent="submit" class="space-y-5">
      <h3 class="text-lg font-bold text-emerald-950">Отправить сообщение</h3>

      <div class="space-y-1.5">
        <label for="name" class="block text-xs font-semibold text-emerald-900">Ваше имя</label>
        <input
          id="name"
          v-model="fields.name"
          type="text"
          required
          placeholder="Иван Иванов"
          class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm text-emerald-950 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-400 transition"
        />
      </div>

      <div class="space-y-1.5">
        <label for="email" class="block text-xs font-semibold text-emerald-900">Email</label>
        <input
          id="email"
          v-model="fields.email"
          type="email"
          required
          placeholder="you@example.com"
          class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm text-emerald-950 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-400 transition"
        />
      </div>

      <div class="space-y-1.5">
        <label for="message" class="block text-xs font-semibold text-emerald-900">Сообщение</label>
        <textarea
          id="message"
          v-model="fields.message"
          rows="4"
          required
          placeholder="Расскажите о вашем проекте..."
          class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm text-emerald-950 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-400 transition resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        class="w-full px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
      >
        Отправить
      </button>

      <p v-if="sent" class="text-xs text-center font-medium text-emerald-700">
        ✅ Спасибо! Сообщение отправлено (демо-режим).
      </p>
    </form>
  </div>
</template>
