<script setup>
import SectionHeader from './SectionHeader.vue'
defineProps({ t: Object })
</script>

<template>
  <section id="process" class="py-20 md:py-28 bg-olive-dark">
    <div class="max-w-6xl mx-auto px-5">
      <SectionHeader index="04" :label="t.process.title" :title="t.process.subtitle" tone="steel" />

      <ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <li v-for="(step, i) in t.process.steps" :key="step.title" v-reveal="i * 100"
          class="bg-paper rounded-sm p-7 flex flex-col hover:-translate-y-1.5 transition-transform duration-300">
          <span class="font-display text-5xl text-olive leading-[0.8] mb-8">{{ i + 1 }}</span>
          <h3 class="font-display text-lg text-ink mb-2">{{ step.title }}</h3>
          <p class="text-ink-soft text-base leading-relaxed">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
