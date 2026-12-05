<script setup>
import { computed } from 'vue'
import { posts } from '../blog/index.js'
import { series } from '../courses/index.js'
import SectionHeader from './SectionHeader.vue'
defineProps({ t: Object, lang: String })

const latest = computed(() => posts.slice(0, 3))

function formatDate(dateStr, lang) {
  return new Date(dateStr).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
}
</script>

<template>
  <section id="blog" class="py-20 md:py-28">
    <div class="max-w-6xl mx-auto px-5">
      <SectionHeader index="05" :label="t.blog.title" :title="t.blog.subtitle" />

      <ul>
        <li v-for="s in series" :key="s.id">
          <a :href="'?course=' + s.id"
            class="group grid md:grid-cols-12 gap-2 md:gap-8 py-7 border-t border-ink/10">
            <span class="md:col-span-3 text-sm text-accent">
              {{ t.courses.label }} · {{ s.lessons.length }} {{ t.courses.lessonsCount }}
            </span>
            <span class="md:col-span-9">
              <span class="block font-display text-3xl text-ink leading-tight group-hover:text-accent transition-colors">{{ s.name[lang] }}</span>
              <span class="block text-ink-soft mt-2">{{ s.description[lang] }}</span>
            </span>
          </a>
        </li>
        <li v-for="post in latest" :key="post.slug">
          <a :href="'?post=' + post.slug"
            class="group grid md:grid-cols-12 gap-2 md:gap-8 py-7 border-t border-ink/10">
            <span class="md:col-span-3 text-sm text-ink/55">
              {{ formatDate(post.date, lang) }} · {{ post.readTime }} {{ t.blog.minRead }}
            </span>
            <span class="md:col-span-9">
              <span class="block font-display text-3xl text-ink leading-tight group-hover:text-accent transition-colors">{{ post.title[lang] }}</span>
              <span class="block text-ink-soft mt-2 line-clamp-2">{{ post.summary[lang] }}</span>
            </span>
          </a>
        </li>
      </ul>

      <div class="border-t border-ink/10 pt-8">
        <a href="?blog" class="text-ink font-medium underline underline-offset-4 decoration-ink/30 hover:decoration-accent">
          {{ t.blog.allArticles }} →
        </a>
      </div>
    </div>
  </section>
</template>
