<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const sections = [
  {
    title: 'Missão',
    text: 'Manter a Qualidade nos produtos, serviços e no atendimento ao cliente, entregando os produtos com eficácia e agilidade.',
    image: '/images/missao.png',
    reverse: false,
  },
  {
    title: 'Visão',
    text: 'Modernizar os sistemas operacionais e equipamentos, que apesar de suprir as necessidades, precisam de adaptações que facilitem e agilizem as compras e vendas, refletindo na diminuição do tempo de atendimento e a capacidade em atender uma demanda maior de cliente.',
    image: '/images/visao.png',
    reverse: true,
  },
  {
    title: 'Valores',
    text: 'Concentrar nas oportunidades e perspectivas de crescimento profissional, apostando na tecnologia e qualidade; não só dos produtos, como também na qualidade do ambiente de trabalho.',
    image: '/images/valores.png',
    reverse: false,
  },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)

  // Hero animation
  gsap.from('.about-hero-text', {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })

  // Sections
  document.querySelectorAll('.about-section').forEach((el) => {
    gsap.from(el, {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        once: true,
      },
    })
  })
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative pt-32 pb-20 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900" />
      <div class="absolute inset-0 bg-[url('/images/sobre-bg.png')] bg-cover bg-center opacity-20 mix-blend-overlay" />

      <div class="container mx-auto px-6 relative z-10">
        <div class="about-hero-text grid lg:grid-cols-2 gap-12 items-center py-16">
          <div>
            <span class="text-primary-400 font-semibold text-sm tracking-widest uppercase">
              Nossa história
            </span>
            <h1 class="font-display text-5xl md:text-6xl font-bold text-white mt-3 leading-tight">
              Sobre a Empresa
            </h1>
            <p class="mt-6 text-lg text-white/70 leading-relaxed max-w-xl">
              Fundada em 1996, com mais de 25 anos no mercado e com sede na Rua Tamaindé, 1519 - Vila Nova Manchester, é uma empresa focada na distribuição de papéis e forte atuação no ramo gráfico. Além de possuir uma vasta linha de produtos, entre eles, papéis especiais, a Camila Papéis se destaca pela agilidade na entrega.
            </p>
          </div>
          <div class="relative">
            <div class="aspect-video rounded-2xl overflow-hidden border border-white/10">
              <img
                src="/images/estoque_sobre.png"
                alt="Estoque Camila Papéis"
                class="w-full h-full object-cover"
              >
            </div>
            <div class="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-500/20 rounded-2xl -z-10" />
            <div class="absolute -top-4 -left-4 w-16 h-16 bg-primary-500/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>

    <!-- Mission, Vision, Values -->
    <section class="py-16 lg:py-24">
      <div class="container mx-auto px-6 max-w-7xl">
        <div class="space-y-16 lg:space-y-24">
          <div
            v-for="section in sections"
            :key="section.title"
            class="about-section grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            :class="section.reverse ? 'lg:direction-rtl' : ''"
          >
            <!-- Image -->
            <div
              :class="[
                'relative group',
                section.reverse ? 'lg:order-2' : ''
              ]"
            >
              <div class="aspect-[4/3] rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <img
                  :src="section.image"
                  :alt="section.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                >
              </div>
              <div class="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-500/10 rounded-2xl -z-10" />
              <div class="absolute -top-4 -left-4 w-16 h-16 bg-primary-500/5 rounded-full -z-10" />
            </div>

            <!-- Content -->
            <div :class="section.reverse ? 'lg:order-1 lg:text-right' : ''">
              <span class="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold mb-4">
                {{ section.title }}
              </span>
              <h2 class="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {{ section.title }}
              </h2>
              <p class="text-gray-500 text-base leading-relaxed">
                {{ section.text }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
