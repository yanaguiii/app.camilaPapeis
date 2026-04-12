<script setup lang="ts">
import { gsap } from 'gsap'

const form = reactive({
  nome: '',
  email: '',
  telefone: '',
  empresa: '',
  papeis: '',
})

const features = [
  {
    title: 'Atendimento',
    description: 'Atendimento rápido e fácil para todo e qualquer cliente, distribuindo papéis em um piscar de olhos.',
    image: '/images/atendimento.png',
  },
  {
    title: 'Qualidade',
    description: 'Contendo uma vastidão de produtos, desde papéis mais simples à papéis especiais, sem perder a qualidade.',
    image: '/images/estoque1.png',
  },
  {
    title: 'Dedicação',
    description: 'Fundada em 1996, com mais de 25 anos no mercado, oferecendo serviços e dicas para sua empresa.',
    image: '/images/handshake.png',
  },
]

const showToast = ref(false)

// Intersection Observer for scroll animations
function useReveal() {
  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = document.querySelectorAll('.reveal')
    if (prefersReducedMotion) {
      els.forEach(el => el.classList.add('revealed'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => observer.observe(el))
  })
}

useReveal()

function handleHeroSubmit() {
  const subject = encodeURIComponent('Cadastro de Pedido - Camila Papéis')
  const body = encodeURIComponent(
    `Nome: ${form.nome}\n`
    + `Email: ${form.email}\n`
    + `Telefone: ${form.telefone}\n`
    + `Empresa: ${form.empresa}\n`
    + `Papéis desejados: ${form.papeis}\n\n`
    + `Especifique abaixo os tamanhos, quantidades e demais detalhes desejados:`,
  )
  window.open(`mailto:camila@camilapapeis.com.br?subject=${subject}&body=${body}`)
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 4000)
}

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return
  const heroTl = gsap.timeline()
  heroTl
    .from('.hero-title', { y: 80, opacity: 0, duration: 1, ease: 'power3.out' })
    .from('.hero-subtitle', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from('.hero-cta', { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero-form', { x: 60, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center overflow-hidden">
      <!-- Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-dark-600 via-primary-300 to-primary-500">
        <img
          src="/images/frente_empresa.png"
          alt="Camila Papéis"
          class="absolute inset-0 w-full h-full object-cover opacity-75 mix-blend-soft-light"
        >
        <div class="absolute inset-0 bg-primary-900/30" />
        <div class="absolute inset-0 bg-gradient-to-t from-dark-900/70 via-transparent to-transparent" />
      </div>

      <!-- Decorative elements -->
      <div class="absolute top-20 right-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
      <div class="absolute bottom-20 left-10 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />

      <div class="container mx-auto px-6 relative z-10 py-32">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Left Content -->
          <div>
            <h1 class="hero-title font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Buscando
              <span class="text-primary-400">papéis</span>
              para sua empresa?
            </h1>
            <p class="hero-subtitle mt-6 text-lg text-white/70 max-w-lg leading-relaxed">
              Aqui na Camila Papéis você encontra qualquer papel!
              Qualidade e variedade em cada folha desde 1996.
            </p>
            <div class="hero-cta mt-8 flex flex-wrap gap-4">
              <NuxtLink
                to="/orcamento"
                class="px-8 py-4 bg-primary-500 text-white rounded-full font-semibold hover:bg-primary-600 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5"
              >
                Solicite seu orçamento
              </NuxtLink>
              <NuxtLink
                to="/produtos"
                class="px-8 py-4 border border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
              >
                Ver produtos
              </NuxtLink>
            </div>
          </div>

          <!-- Right Form -->
          <div class="hero-form bg-white/4 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 class="font-display text-2xl font-bold text-white mb-2">
              Cadastre seu pedido já!
            </h2>
            <p class="text-white/60 text-sm mb-6">
              Preencha seus dados e solicite seus papéis.
            </p>
            <form class="space-y-4" @submit.prevent="handleHeroSubmit">
              <input
                v-model="form.nome"
                type="text"
                placeholder="Nome *"
                required
                class="w-full px-5 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-primary-400 focus:bg-white/15 transition-all duration-300"
              >
              <input
                v-model="form.email"
                type="email"
                placeholder="Email *"
                required
                class="w-full px-5 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-primary-400 focus:bg-white/15 transition-all duration-300"
              >
              <input
                v-model="form.telefone"
                type="tel"
                placeholder="Telefone *"
                required
                class="w-full px-5 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-primary-400 focus:bg-white/15 transition-all duration-300"
              >
              <input
                v-model="form.empresa"
                type="text"
                placeholder="Empresa"
                class="w-full px-5 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-primary-400 focus:bg-white/15 transition-all duration-300"
              >
              <input
                v-model="form.papeis"
                type="text"
                placeholder="Papéis desejados"
                class="w-full px-5 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-primary-400 focus:bg-white/15 transition-all duration-300"
              >
              <button
                type="submit"
                class="w-full py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                ENVIAR
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-24 lg:py-32 bg-gray-50">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 reveal reveal-up">
          <span class="text-primary-500 font-semibold text-sm tracking-widest uppercase">
            Por que nos escolher
          </span>
          <h2 class="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Excelência em cada detalhe
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in features"
            :key="feature.title"
            class="reveal reveal-up group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            :style="{ transitionDelay: `${index * 150}ms` }"
          >
            <div class="h-56 relative overflow-hidden">
              <img
                :src="feature.image"
                :alt="feature.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              >
              <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div class="p-8">
              <h3 class="font-display text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                {{ feature.title }}
              </h3>
              <p class="text-gray-500 leading-relaxed">
                {{ feature.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 lg:py-32 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500" />
      <div class="container mx-auto px-6 relative z-10 text-center reveal reveal-up">
        <h2 class="font-display text-4xl md:text-5xl font-bold text-white mb-6">
          Qualidade e Variedade em Cada Folha
        </h2>
        <p class="text-white/80 text-lg max-w-2xl mx-auto mb-10">
          Encontre os melhores papéis para suas necessidades profissionais e criativas.
          Escolha Camila Papéis e dê o toque perfeito aos seus projetos!
        </p>
        <NuxtLink
          to="/orcamento"
          class="inline-block px-10 py-4 bg-white text-primary-600 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
        >
          Solicite seu orçamento
        </NuxtLink>
      </div>
    </section>

  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-300 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-4"
  >
    <div
      v-if="showToast"
      class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-xl whitespace-nowrap"
    >
      <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
      </svg>
      <span class="font-medium">Email aberto! Verifique seu cliente de email.</span>
    </div>
  </Transition>
  </div>
</template>
