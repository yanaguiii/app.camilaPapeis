<script setup lang="ts">
import { gsap } from 'gsap'

const form = reactive({
  nome: '',
  sobrenome: '',
  email: '',
  telefone: '',
  empresa: '',
  papeis: '',
  especificacoes: '',
})

onMounted(() => {
  gsap.from('.form-container', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.2,
  })
})

function handleSubmit() {
  const subject = encodeURIComponent('Solicitação de Orçamento - Camila Papéis')
  const body = encodeURIComponent(
    `Nome: ${form.nome} ${form.sobrenome}\n`
    + `Email: ${form.email}\n`
    + `Telefone: ${form.telefone}\n`
    + `Empresa: ${form.empresa}\n`
    + `Papéis desejados: ${form.papeis}\n\n`
    + `Especificações:\n${form.especificacoes}`,
  )
  window.open(`mailto:camila@camilapapeis.com.br?subject=${subject}&body=${body}`)
}
</script>

<template>
  <div>
    <!-- Form Section -->
    <section class="pt-32 pb-16 lg:pb-24">
      <div class="container mx-auto px-6">
        <div class="form-container max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <span class="text-primary-500 font-semibold text-sm tracking-widest uppercase">
              Orçamento
            </span>
            <h1 class="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-3">
              Solicite seus papéis!
            </h1>
            <p class="mt-4 text-gray-500 text-lg">
              Preencha o formulário abaixo e entraremos em contato
            </p>
          </div>

          <form class="space-y-6" @submit.prevent="handleSubmit">
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label for="nome" class="block text-sm font-medium text-gray-700 mb-2">Primeiro nome <span class="text-red-500">*</span></label>
                <input
                  id="nome"
                  v-model="form.nome"
                  type="text"
                  required
                  class="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                >
              </div>
              <div>
                <label for="sobrenome" class="block text-sm font-medium text-gray-700 mb-2">Sobrenome</label>
                <input
                  id="sobrenome"
                  v-model="form.sobrenome"
                  type="text"
                  class="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                >
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email <span class="text-red-500">*</span></label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                >
              </div>
              <div>
                <label for="telefone" class="block text-sm font-medium text-gray-700 mb-2">Telefone <span class="text-red-500">*</span></label>
                <input
                  id="telefone"
                  v-model="form.telefone"
                  type="tel"
                  required
                  class="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                >
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label for="empresa" class="block text-sm font-medium text-gray-700 mb-2">Empresa</label>
                <input
                  id="empresa"
                  v-model="form.empresa"
                  type="text"
                  class="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                >
              </div>
              <div>
                <label for="papeis" class="block text-sm font-medium text-gray-700 mb-2">Papéis desejados</label>
                <input
                  id="papeis"
                  v-model="form.papeis"
                  type="text"
                  placeholder="Ex: Couchê, Off-Set, Color Plus..."
                  class="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                >
              </div>
            </div>

            <div>
              <label for="especificacoes" class="block text-sm font-medium text-gray-700 mb-2">Especificações</label>
              <textarea
                id="especificacoes"
                v-model="form.especificacoes"
                rows="5"
                placeholder="Ex: tamanho, quantidade, gramatura, acabamento desejado..."
                class="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-400/20 transition-all duration-300 resize-none"
              />
            </div>

            <div class="text-center pt-4">
              <button
                type="submit"
                class="px-12 py-4 bg-primary-500 text-white rounded-full font-bold text-lg hover:bg-primary-600 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                Enviar Pedido
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
