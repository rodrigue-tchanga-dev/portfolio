<script setup>
import SectionHeader from './SectionHeader.vue'
defineProps({ t: Object })
</script>

<template>
  <section id="why" class="py-20 md:py-28 bg-ink text-paper">
    <div class="max-w-6xl mx-auto px-5">
      <SectionHeader index="03" :label="t.why.title" :title="t.why.subtitle" tone="dark" />

      <div class="grid md:grid-cols-2 gap-4">
        <div v-for="(w, i) in t.why.items" :key="w.title" v-reveal="(i % 2) * 120"
          class="group p-8 rounded-sm bg-paper/[0.04] border border-paper/10 hover:border-accent-light/60 transition-colors">
          <span :class="['bg-olive-light', 'bg-steel-light', 'bg-graphite-light', 'bg-brass-light'][i % 4]"
            class="inline-flex w-12 h-12 rounded-full items-center justify-center font-display text-2xl text-ink">{{ ['✳', '↗', '◎', '✦'][i % 4] }}</span>
          <h3 class="font-display text-xl leading-tight mt-5 mb-3">{{ w.title }}</h3>
          <p class="text-paper/85 leading-relaxed">{{ w.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
