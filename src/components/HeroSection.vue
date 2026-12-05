<script setup>
import { ref } from 'vue'
defineProps({ t: Object })
const photoError = ref(false)
</script>

<template>
  <section class="relative pt-28 md:pt-32 pb-16 md:pb-20 overflow-hidden">
    <!-- Grand cercle décoratif en arrière-plan -->
    <div class="absolute -right-40 -top-40 w-[38rem] h-[38rem] rounded-full border border-ink/10 pointer-events-none"></div>
    <div class="absolute -right-24 -top-24 w-[26rem] h-[26rem] rounded-full border border-ink/10 pointer-events-none"></div>

    <div class="relative max-w-6xl mx-auto px-5">
      <div class="grid md:grid-cols-12 gap-10 md:gap-12 items-center">

        <!-- Texte : promesse, accroche et boutons regroupés face à la photo -->
        <div class="md:col-span-7 lg:col-span-8">
          <p v-reveal class="inline-flex items-center gap-2 text-base text-ink/80 bg-paper-deep rounded-full px-3 py-1.5 mb-7">
            <span class="relative flex w-2 h-2">
              <span class="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60"></span>
              <span class="relative w-2 h-2 rounded-full bg-emerald-600"></span>
            </span>
            {{ t.hero.availableClient }}
          </p>

          <h1 v-reveal="100" class="font-display text-ink text-3xl sm:text-4xl lg:text-[3.1rem] leading-[1.15] sm:leading-[1.15] tracking-tight">
            {{ t.hero.headline }}
            <em class="text-accent">{{ t.hero.headlineAccent }}</em>
          </h1>

          <p v-reveal="150" class="mt-7 max-w-2xl text-base md:text-lg text-ink-soft leading-relaxed">
            {{ t.hero.pitch }}
          </p>

          <div v-reveal="200" class="mt-9 flex flex-wrap items-center gap-6">
            <a href="#contact"
              class="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-ink text-paper font-medium hover:bg-accent transition-colors">
              {{ t.hero.startBtn }}
              <span class="w-9 h-9 rounded-full bg-paper text-ink flex items-center justify-center transition-transform group-hover:rotate-[-45deg]">→</span>
            </a>
            <a href="#projects" class="text-ink font-medium underline underline-offset-4 decoration-accent/50 hover:decoration-accent">
              {{ t.hero.casesBtn }}
            </a>
          </div>
        </div>

        <!-- Photo -->
        <figure v-reveal="250" class="md:col-span-5 lg:col-span-4 relative w-full max-w-[16rem] sm:max-w-[18rem] md:max-w-[20rem] md:justify-self-end">
          <div class="absolute inset-0 translate-x-3 translate-y-3 bg-steel-dark rounded-sm"></div>
          <img
            v-if="!photoError"
            src="/photo.jpg"
            alt="Rodrigue Tchanga"
            @error="photoError = true"
            class="relative w-full aspect-[4/5] object-cover object-top rounded-sm"
          >
          <div v-else class="relative w-full aspect-[4/5] bg-paper-deep rounded-sm flex items-center justify-center font-display text-6xl text-ink/40">RT</div>
        </figure>
      </div>

      <!-- Preuves -->
      <ul class="grid sm:grid-cols-3 gap-3 mt-14 md:mt-16">
        <li v-for="(p, i) in t.hero.proof" :key="p" v-reveal="i * 100"
          :class="['bg-olive-light', 'bg-steel-light', 'bg-graphite-light'][i % 3]"
          class="flex gap-3 items-start rounded-sm p-5 text-base text-ink/80 leading-snug">
          <span :class="['text-olive-dark', 'text-steel-dark', 'text-graphite-dark'][i % 3]" class="font-display text-2xl leading-none">✳</span>
          {{ p }}
        </li>
      </ul>
    </div>
  </section>
</template>
