<script setup lang="ts">
import { gsap } from 'gsap'

defineProps<{
  title: string
}>()

const tabs = [
  { name: 'Sentido da Fibra', path: '/informacoes/fibra' },
  { name: 'Formatos padrões', path: '/informacoes/formatos' },
  { name: 'Formatos mais usados', path: '/informacoes/formatos-usados' },
  { name: 'Pesos', path: '/informacoes/pesos' },
  { name: 'Dicas', path: '/informacoes/dicas' },
]

const route = useRoute()
const contentRef = ref<HTMLElement>()

function isActive(path: string) {
  return route.path === path
}

onMounted(() => {
  gsap.from('.info-hero', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
  })

  gsap.from('.info-content', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    delay: 0.3,
    ease: 'power3.out',
  })
})
</script>

<template>
  <div>
    <!-- Hero Banner -->
    <section class="relative pt-32 pb-8 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-700 to-amber-800/40" />
      <div class="absolute inset-0 bg-[url('/images/info_lamp.png')] bg-cover bg-center opacity-30 mix-blend-overlay" />

      <div class="container mx-auto px-6 relative z-10 info-hero">
        <div class="py-16">
          <h1 class="font-display text-5xl md:text-6xl font-bold text-white">
            Informações
          </h1>
        </div>

        <!-- Tabs -->
        <div class="flex flex-wrap gap-2 pb-4">
          <NuxtLink
            v-for="tab in tabs"
            :key="tab.path"
            :to="tab.path"
            :class="[
              'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
              isActive(tab.path)
                ? 'bg-primary-500 text-white shadow-md'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white backdrop-blur-sm'
            ]"
          >
            {{ tab.name }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section ref="contentRef" class="py-16 lg:py-20 info-content">
      <div class="container mx-auto px-6">
        <h2 class="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          {{ title }}
        </h2>
        <slot />
      </div>
    </section>
  </div>
</template>
