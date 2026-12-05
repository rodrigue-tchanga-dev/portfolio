<script setup>
import { computed } from 'vue'
import { lang, t, toggleLang } from './i18n.js'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import PrestationsBand from './components/PrestationsBand.vue'
import ServicesSection from './components/ServicesSection.vue'
import CaseStudiesSection from './components/CaseStudiesSection.vue'
import WhyMeSection from './components/WhyMeSection.vue'
import ProcessSection from './components/ProcessSection.vue'
import PartnersSection from './components/PartnersSection.vue'
import ContactSection from './components/ContactSection.vue'
import CVPage from './components/CVPage.vue'
import BlogPage from './components/BlogPage.vue'
import CoursePage from './components/CoursePage.vue'

const params = new URLSearchParams(window.location.search)
const showCV     = computed(() => params.has('cv'))
const showCourse = computed(() => params.has('course'))
const showBlog   = computed(() => params.has('blog') || params.has('post'))
</script>

<template>
  <!-- Mode CV -->
  <CVPage v-if="showCV" />

  <!-- Mode Cours (série ou leçon) -->
  <CoursePage v-else-if="showCourse" />

  <!-- Mode Blog (liste ou article) -->
  <BlogPage v-else-if="showBlog" />

  <!-- Portfolio principal -->
  <div v-else class="font-body text-ink bg-paper antialiased selection:bg-accent selection:text-paper">
    <NavBar :t="t" :lang="lang" @toggle-lang="toggleLang" />
    <HeroSection :t="t" />
    <PrestationsBand :t="t" />
    <ServicesSection :t="t" />
    <CaseStudiesSection :t="t" />
    <WhyMeSection :t="t" />
    <ProcessSection :t="t" />
    <PartnersSection :t="t" />
    <ContactSection :t="t" :lang="lang" />

    <!-- Footer + lien discret pour ESN / recruteurs (le CV technique reste sur ?cv) -->
    <footer class="bg-ink text-paper/85 text-base">
      <div class="max-w-6xl mx-auto px-5 py-8 border-t border-paper/15 flex flex-col sm:flex-row gap-3 justify-between">
        <span>© 2026 Rodrigue Tchanga</span>
        <span class="flex flex-wrap gap-x-4 gap-y-1">
          <span>{{ t.recruiters.text }}</span>
          <a href="?cv" target="_blank" class="text-paper/80 hover:text-paper underline underline-offset-4 decoration-paper/25">{{ t.recruiters.link }}</a>
          <a href="?blog" class="text-paper/80 hover:text-paper underline underline-offset-4 decoration-paper/25">{{ t.recruiters.blog }}</a>
        </span>
      </div>
    </footer>
  </div>
</template>
