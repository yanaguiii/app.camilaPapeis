<script setup lang="ts">
const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Produtos', path: '/produtos' },
  { name: 'Informações', path: '/informacoes' },
]

const contactInfo = [
  { label: 'Endereço', value: 'Rua Tamaindé, 1519 –\nVila Nova Manchester, São Paulo', maps: 'https://www.google.com/maps/search/?api=1&query=Rua+Tamaind%C3%A9+1519+Vila+Nova+Manchester+São+Paulo' },
  { label: 'Telefone', value: '(11) 2090-2751\n0800-0157788', whatsapp: 'https://wa.me/551120902751' },
  { label: 'Email', value: 'camila@camilapapeis.com.br', mailto: 'mailto:camila@camilapapeis.com.br?subject=Solicita%C3%A7%C3%A3o%20de%20Or%C3%A7amento%20-%20Camila%20Pap%C3%A9is&body=Nome%3A%20%0AEmail%3A%20%0ATelefone%3A%20%0AEmpresa%3A%20%0APap%C3%A9is%20desejados%3A%20%0A%0AEspecifique%20os%20tamanhos%20desejados%3A' },
  { label: 'Instagram', value: '@camilapapeis', instagram: 'https://www.instagram.com/camilapapeis' },
]
</script>

<template>
  <footer class="bg-dark-800 text-white">
    <!-- Contact Bar -->
    <div class="bg-dark-700">
      <div class="container mx-auto px-6 py-16">
        <h3 class="font-display text-3xl font-bold text-center mb-12">
          Onde nos encontrar
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="info in contactInfo"
            :key="info.label"
            class="text-center"
          >
            <h4 class="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-3">
              {{ info.label }}
            </h4>
            <template v-if="info.whatsapp">
              <a
                :href="info.whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                class="text-gray-300 text-sm hover:text-green-400 transition-colors duration-300 underline-offset-2 hover:underline"
              >
                {{ info.value.split('\n')[0] }}
              </a>
              <br>
              <span class="text-gray-300 text-sm">{{ info.value.split('\n')[1] }}</span>
            </template>
            <a
              v-else-if="info.maps"
              :href="info.maps"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-300 text-sm whitespace-pre-line leading-relaxed hover:text-primary-400 transition-colors duration-300 underline-offset-2 hover:underline"
            >{{ info.value }}</a>
            <a
              v-else-if="info.mailto"
              :href="info.mailto"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-300 text-sm hover:text-primary-400 transition-colors duration-300 underline-offset-2 hover:underline"
            >{{ info.value }}</a>
            <a
              v-else-if="info.instagram"
              :href="info.instagram"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-300 text-sm hover:text-primary-400 transition-colors duration-300 underline-offset-2 hover:underline"
            >{{ info.value }}</a>
            <p v-else class="text-gray-300 text-sm whitespace-pre-line leading-relaxed">
              {{ info.value }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="container mx-auto px-6 py-6">
      <div class="flex flex-col md:flex-row items-center gap-4">
        <!-- Logo -->
        <div class="md:flex-1">
          <NuxtLink to="/" class="inline-flex items-center">
            <img
              src="/images/full_logo.png"
              alt="Camila Papéis"
              class="h-8 w-auto brightness-0 invert"
            >
          </NuxtLink>
        </div>

        <!-- Nav -->
        <nav class="md:flex-1 flex items-center justify-center gap-6">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="text-sm text-gray-400 hover:text-primary-400 transition-colors duration-300"
          >
            {{ link.name }}
          </NuxtLink>
        </nav>

        <!-- Social -->
        <div class="md:flex-1 flex justify-end">
          <a
            href="https://www.instagram.com/camilapapeis"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-400 hover:text-primary-400 transition-colors duration-300"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>
        </div>
      </div>

      <div class="mt-6 pt-6 border-t border-gray-700/50 text-center">
        <p class="text-xs text-gray-500">
          Copyright 2017–{{ new Date().getFullYear() }} &copy; Camila | Soluções em tecnologia
        </p>
      </div>
    </div>
  </footer>
</template>
