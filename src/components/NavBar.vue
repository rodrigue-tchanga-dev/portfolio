<script setup>
import { ref } from 'vue'
import { social } from '../config.js'
defineProps({ t: Object, lang: String })
defineEmits(['toggle-lang'])
const open = ref(false)
const links = ['services', 'projects', 'why', 'process']
const logo = import.meta.env.BASE_URL + 'logo.svg'
</script>

<template>
  <header class="fixed top-0 w-full z-50 bg-paper border-b border-ink/10">
    <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">

      <a href="#" class="flex items-center gap-2.5 font-display text-lg text-ink leading-none">
        <img :src="logo" alt="" width="32" height="38" class="h-9 w-auto">
        <span>Rodrigue Tchanga<span class="text-accent">.</span></span>
      </a>

      <nav class="hidden md:flex items-center gap-7 text-base">
        <a v-for="key in links" :key="key" :href="'#' + key"
          class="text-ink/80 hover:text-ink transition-colors">
          {{ t.nav[key] }}
        </a>
      </nav>

      <div class="flex items-center gap-4">
        <button @click="$emit('toggle-lang')"
          class="text-xs font-semibold text-ink/80 hover:text-ink transition-colors tracking-wide">
          {{ lang === 'fr' ? 'EN' : 'FR' }}
        </button>
        <a href="#contact"
          class="hidden sm:inline-flex px-4 py-2 rounded-full bg-ink text-paper text-base font-medium hover:bg-accent transition-colors">
          {{ t.nav.contact }}
        </a>
        <button @click="open = !open" class="md:hidden text-ink" :aria-label="open ? 'Fermer' : 'Menu'">
          <i class="fas" :class="open ? 'fa-xmark' : 'fa-bars'"></i>
        </button>
      </div>
    </div>

    <div v-if="open" class="md:hidden bg-paper border-t border-ink/10 px-5 py-5 flex flex-col gap-4">
      <a v-for="key in [...links, 'contact']" :key="key" :href="'#' + key" @click="open = false"
        class="font-display text-2xl text-ink">
        {{ t.nav[key] }}
      </a>
      <div class="flex gap-5 pt-3 border-t border-ink/10 text-base text-ink/80">
        <a :href="social.linkedin" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div>
  </header>
</template>
