<script setup>
import SectionHeader from './SectionHeader.vue'
defineProps({ t: Object })
const domain = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
// Les chemins des locales ne passent pas par Vite : on ajoute la base (/portfolio/)
const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')
</script>

<template>
  <section id="projects" class="py-20 md:py-28 bg-paper-deep">
    <div class="max-w-6xl mx-auto px-5">
      <SectionHeader index="02" :label="t.cases.title" :title="t.cases.subtitle" />

      <div class="space-y-24 md:space-y-32">
        <article v-for="(c, i) in t.cases.items" :key="c.name">

          <!-- Visuel : capture dans un cadre de navigateur, sur la couleur du projet -->
          <a v-reveal :href="c.url" target="_blank" rel="noopener"
            class="group block relative rounded-sm overflow-hidden px-5 pt-12 sm:px-12 sm:pt-14 md:px-20 md:pt-20"
            :style="{ backgroundColor: c.tint }">
            <span class="absolute top-4 left-6 sm:top-5 sm:left-8 font-display text-paper/90 text-xl">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="absolute top-4 right-6 sm:top-5 sm:right-8 text-paper/90 text-base font-medium">{{ domain(c.url) }} ↗</span>

            <div class="rounded-t-lg overflow-hidden shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
              <div class="bg-[#e9e6e0] h-7 sm:h-8 flex items-center gap-1.5 px-3">
                <span class="w-2.5 h-2.5 rounded-full bg-[#ec6a5e]"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[#f4bf4f]"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[#61c554]"></span>
                <span class="ml-3 flex-1 max-w-xs h-4 sm:h-5 rounded bg-white/80 text-[10px] sm:text-xs text-ink/80 flex items-center px-2">{{ domain(c.url) }}</span>
              </div>
              <img v-if="c.image" :src="asset(c.image)" :alt="c.name" loading="lazy" class="block w-full aspect-[16/9] object-cover object-top">
            </div>
          </a>

          <!-- Texte -->
          <div class="grid md:grid-cols-12 gap-8 md:gap-10 mt-10">
            <header v-reveal class="md:col-span-4">
              <p class="text-base font-medium mb-2" :style="{ color: c.tint }">{{ c.sector }}</p>
              <h3 class="font-display text-3xl md:text-4xl text-ink leading-none tracking-tight">{{ c.name }}</h3>
            </header>
            <div v-reveal="100" class="md:col-span-4 space-y-6">
              <div>
                <p class="text-base text-ink/80 mb-2">{{ t.cases.problemLabel }}</p>
                <p class="text-ink-soft leading-relaxed">{{ c.problem }}</p>
              </div>
              <div>
                <p class="text-base text-ink/80 mb-2">{{ t.cases.solutionLabel }}</p>
                <p class="text-ink-soft leading-relaxed">{{ c.solution }}</p>
              </div>
            </div>
            <div v-reveal="200" class="md:col-span-4">
              <div class="bg-paper rounded-sm p-6 border-l-4" :style="{ borderColor: c.tint }">
                <p class="text-base mb-3 font-medium" :style="{ color: c.tint }">{{ t.cases.resultLabel }}</p>
                <p class="text-lg font-medium text-ink leading-snug">{{ c.result }}</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
