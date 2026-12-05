<script setup>
import { tintAt } from '../tints.js'
defineProps({ t: Object })
</script>

<template>
  <section aria-labelledby="prestations-label" class="bg-graphite-light border-y border-ink/10 py-10 md:py-12">
    <div class="max-w-6xl mx-auto px-5">
      <p id="prestations-label" class="text-base text-ink/80 mb-5">{{ t.services.bandLabel }}</p>

      <!-- Défilement horizontal au doigt sur mobile, grille de 5 sur grand écran -->
      <ul class="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0">
        <li v-for="(s, i) in t.services.items" :key="s.short" v-reveal="i * 60"
          class="snap-start shrink-0 w-[72%] sm:w-[42%] lg:w-auto">
          <a :href="'#service-' + (i + 1)"
            class="group h-full flex flex-col bg-paper rounded-sm border-t-[3px] p-5 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5 transition-all duration-300"
            :class="tintAt(i).border">
            <span class="font-display text-lg leading-none" :class="tintAt(i).num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="font-display text-lg text-ink leading-tight mt-4">{{ s.short }}</span>
            <span class="text-base text-ink-soft leading-snug mt-2 flex-1">{{ s.audience }}</span>
            <span class="mt-4 text-ink/40 group-hover:text-accent group-hover:translate-y-0.5 transition-all">↓</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
