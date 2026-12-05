import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// v-reveal : fait apparaître un élément quand il entre à l'écran
const observer = typeof IntersectionObserver !== 'undefined'
  ? new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          observer.unobserve(e.target)
        }
      }
    }, { threshold: 0.12 })
  : null

const reveal = {
  mounted(el, binding) {
    if (!observer) return
    el.classList.add('reveal')
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`
    observer.observe(el)
  },
  unmounted(el) { observer?.unobserve(el) },
}

createApp(App).directive('reveal', reveal).mount('#app')
