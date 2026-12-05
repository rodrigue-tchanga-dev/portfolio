<script setup>
defineProps({ t: Object })
// Les chemins des locales ne passent pas par Vite : on ajoute la base (/portfolio/)
const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')
</script>

<template>
  <section id="partners" class="py-20 md:py-24">
    <div class="max-w-6xl mx-auto px-5">
      <div class="grid md:grid-cols-12 gap-6 md:gap-8 pt-6 border-t border-ink/15">
        <p class="md:col-span-3 text-base text-ink/80">{{ t.partners.title }}</p>
        <div class="md:col-span-9 space-y-6">
          <a v-for="p in t.partners.items" :key="p.name" v-reveal :href="p.url" target="_blank" rel="noopener noreferrer"
            class="group flex flex-col sm:flex-row sm:items-center gap-6 p-6 rounded-sm bg-steel-light hover:bg-ink transition-colors duration-300">
            <div class="w-28 h-28 shrink-0 rounded-sm bg-paper flex items-center justify-center p-2">
              <img v-if="p.logo" :src="asset(p.logo)" :alt="'Logo ' + p.name" class="w-full h-full object-contain scale-110">
            </div>
            <div class="flex-1">
              <span class="font-display text-xl md:text-2xl text-ink group-hover:text-paper transition-colors">{{ p.name }}</span>
              <p class="text-ink-soft group-hover:text-paper/85 mt-1 max-w-2xl transition-colors">{{ p.description }}</p>
            </div>
            <span class="text-2xl text-ink group-hover:text-accent-light transition-all group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
