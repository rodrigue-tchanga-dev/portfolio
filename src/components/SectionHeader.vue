<script setup>
import { computed } from 'vue'
// tone : 'light' (fond papier), 'dark' (fond encre), 'accent' (fond orange)
const props = defineProps({ index: String, label: String, title: String, tone: { type: String, default: 'light' } })
const c = computed(() => ({
  light:  { rule: 'border-ink/15',   label: 'text-ink/80',   num: 'text-accent',       title: 'text-ink' },
  dark:   { rule: 'border-paper/20', label: 'text-paper/85', num: 'text-accent-light', title: 'text-paper' },
  steel:  { rule: 'border-paper/25', label: 'text-paper/85', num: 'text-accent-light', title: 'text-paper' },
  accent: { rule: 'border-paper/35', label: 'text-paper/85', num: 'text-paper', title: 'text-paper' },
}[props.tone]))
</script>

<template>
  <div v-reveal class="grid md:grid-cols-12 gap-4 md:gap-8 pt-6 mb-14 md:mb-20 border-t-4 border-double" :class="c.rule">
    <p class="md:col-span-3 text-base" :class="c.label">
      <span :class="c.num" class="font-semibold">{{ index }}</span>
      <span class="mx-2">/</span>{{ label }}
    </p>
    <h2 class="md:col-span-9 font-display text-2xl sm:text-3xl md:text-4xl leading-[1.15] sm:leading-[1.15] tracking-tight" :class="c.title">
      {{ title }}
    </h2>
  </div>
</template>
