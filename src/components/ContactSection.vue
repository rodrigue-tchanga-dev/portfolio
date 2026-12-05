<script setup>
import { social } from '../config.js'
defineProps({ t: Object, lang: String })
</script>

<template>
  <section id="contact" class="bg-ink text-paper pt-20 md:pt-28 pb-16">
    <div class="max-w-6xl mx-auto px-5">
      <p class="text-base text-paper/85 mb-6"><span class="text-accent-light">05</span><span class="mx-2">/</span>{{ t.contact.title }}</p>

      <h2 class="font-display text-3xl sm:text-4xl md:text-5xl leading-[0.98] tracking-tight max-w-4xl">
        {{ t.contact.subtitle }}<span class="text-accent-light">.</span>
      </h2>
      <p class="text-paper/85 text-lg max-w-xl mt-8">{{ t.contact.pitch }}</p>

      <div class="mt-14 grid md:grid-cols-12 gap-10 pt-8 border-t border-paper/20">
        <div class="md:col-span-8">
          <a :href="'mailto:' + t.contact.email"
            class="font-display text-xl sm:text-2xl md:text-3xl underline underline-offset-8 decoration-paper/25 hover:decoration-accent-light break-all">
            {{ t.contact.email }}
          </a>
          <a :href="'tel:' + t.contact.phone.replace(/\s/g, '')"
            class="block mt-5 text-xl text-paper/80 hover:text-paper">
            {{ t.contact.phone }}
          </a>
        </div>
        <ul class="md:col-span-4 space-y-3 text-paper/80 md:text-right">
          <li><a :href="social.linkedin" target="_blank" rel="noopener" class="hover:text-paper">LinkedIn ↗</a></li>
          <li><a :href="social.github" target="_blank" rel="noopener" class="hover:text-paper">GitHub ↗</a></li>
        </ul>
      </div>
    </div>
  </section>
</template>
