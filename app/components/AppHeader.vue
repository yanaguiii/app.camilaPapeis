<script setup lang="ts">
const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Produtos', path: '/produtos' },
  { name: 'Informações', path: '/informacoes' },
  { name: 'Orçamento', path: '/orcamento' },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 50
  })
})

watch(() => route.path, () => {
  isMobileMenuOpen.value = false
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
        : 'bg-transparent py-5'
    ]"
  >
    <div class="container mx-auto px-6 flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <div class="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <span class="text-white font-bold text-lg">C</span>
        </div>
        <div>
          <span
            :class="[
              'font-display text-xl font-bold transition-colors duration-300',
              isScrolled ? 'text-gray-900' : 'text-white'
            ]"
          >
            camila
          </span>
          <span
            :class="[
              'font-display text-xl font-bold transition-colors duration-300',
              isScrolled ? 'text-primary-500' : 'text-primary-300'
            ]"
          >
            papéis
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-1">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          :class="[
            'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative',
            isActive(link.path)
              ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30'
              : isScrolled
                ? 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                : 'text-white/80 hover:text-white hover:bg-white/10'
          ]"
        >
          {{ link.name }}
        </NuxtLink>
      </nav>

      <!-- Instagram + Mobile Toggle -->
      <div class="flex items-center gap-4">
        <a
          href="https://www.instagram.com/camilapapeis"
          target="_blank"
          rel="noopener noreferrer"
          :class="[
            'transition-colors duration-300',
            isScrolled ? 'text-gray-500 hover:text-primary-500' : 'text-white/80 hover:text-white'
          ]"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden p-2"
          :class="isScrolled ? 'text-gray-700' : 'text-white'"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100"
      >
        <nav class="container mx-auto px-6 py-4 flex flex-col gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            :class="[
              'px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
              isActive(link.path)
                ? 'bg-primary-50 text-primary-600'
                : 'text-gray-600 hover:bg-gray-50'
            ]"
          >
            {{ link.name }}
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>
