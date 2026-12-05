<script setup>
import SectionHeader from './SectionHeader.vue'
import { tintAt } from '../tints.js'
defineProps({ t: Object })
</script>

<template>
  <section id="services" class="py-20 md:py-28">
    <div class="max-w-6xl mx-auto px-5">
      <SectionHeader index="01" :label="t.services.title" :title="t.services.subtitle" />

      <ol>
        <li v-for="(s, i) in t.services.items" :key="s.title" v-reveal="i * 80" :id="'service-' + (i + 1)"
          class="scroll-mt-24 group relative grid md:grid-cols-12 gap-3 md:gap-8 py-9 md:px-6 -mx-0 md:-mx-6 border-t border-ink/10 last:border-b rounded-sm transition-colors duration-300 hover:bg-ink">
          <span class="md:col-span-1 font-display text-2xl group-hover:text-accent-light transition-colors" :class="tintAt(i).num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="md:col-span-5 font-display text-xl md:text-[1.4rem] text-ink leading-tight group-hover:text-paper transition-colors">
            {{ s.title }}
          </h3>
          <div class="md:col-span-6">
            <p class="text-ink-soft leading-relaxed group-hover:text-paper/85 transition-colors">{{ s.text }}</p>
            <p class="mt-4 inline-flex items-start gap-2 font-medium text-ink group-hover:bg-accent group-hover:text-paper px-3 py-1.5 rounded-sm transition-colors" :class="tintAt(i).chip">
              <span class="transition-transform group-hover:translate-x-1">→</span> {{ s.outcome }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
