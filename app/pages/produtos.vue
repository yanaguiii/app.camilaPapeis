<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const activeFilter = ref('todos')

const filters = [
  { id: 'todos', name: 'Todos' },
  { id: 'offset', name: 'Off-Set' },
  { id: 'neutra', name: 'Cor Neutra' },
  { id: 'colorido', name: 'Colorido' },
  { id: 'grafico', name: 'Gráfico' },
  { id: 'rigido', name: 'Rígido' },
  { id: 'flexivel', name: 'Flexível' },
  { id: 'duplicacao', name: 'Duplicação' },
]

const products = [
  { name: 'Color Plus', desc: 'Convites, folders, flyers, cartões de visita, encadernações, capas e artesanato.', grammage: 'Cores: Vermelho, amarelo, azul, verde, rosa, neutro, etc.', formats: '50x66cm, 55x73cm e 66x96cm', tags: ['colorido', 'flexivel'], image: '/images/products/color_plus.png' },
  { name: 'Cartolina', desc: 'Trabalhos escolares, embalagem, encadernações artísticas, entre outras técnicas.', grammage: '150g a 240g', formats: '50x66cm, 55x73cm e 66x96cm', tags: ['flexivel', 'colorido'], image: '/images/products/cartolina.png' },
  { name: 'Couchê', desc: 'Cartões de visita, mini cartões, tags, folders, cartazes, pastas, revistas e catálogos.', grammage: '80g, 90g, 120g, 150g, 250g, 300g', formats: 'Diversos', tags: ['flexivel', 'grafico', 'neutra'], image: '/images/products/couche.png' },
  { name: 'Off-Set', desc: 'Panfletos de rua, miolos de livros, memorandos, receituários, notas fiscais.', grammage: '50 a 300g', formats: 'Diversos', tags: ['offset', 'neutra', 'flexivel'], image: '/images/products/off_set.png' },
  { name: 'Off-Set Black', desc: 'Revestimentos, embalagens, aceita todos os tipos de impressão.', grammage: '80g, 120g, 180g, 240g e 320g', formats: 'Diversos', tags: ['offset', 'flexivel', 'neutra'], image: '/images/products/off_set_black.png' },
  { name: 'Off-Set Bobina', desc: 'Jornais e revistas, catálogos e manuais, livros e apostilas.', grammage: 'Leves: 45 a 60g. Pesadas: até 120g', formats: 'Bobinas', tags: ['offset', 'flexivel', 'neutra'], image: '/images/products/off_set_bobina.png' },
  { name: 'Kraft', desc: 'Envelopes, sacolas, caixas e também com acabamentos especiais como laminado de alumínio.', grammage: '80 x 120g', formats: 'Diversos', tags: ['flexivel', 'neutra'], image: '/images/products/kraft.png' },
  { name: 'Eco Millennium', desc: 'Impressões em geral como cadernos, agendas, blocos, malas diretas.', grammage: '75g e 90g', formats: 'Diversos', tags: ['neutra', 'flexivel'], image: '/images/products/eco_millennium.png' },
  { name: 'Papel Cinza', desc: 'Encadernações, embalagens, artesanato, displays e suportes.', grammage: '300 a 400g, 600 a 800g, e 1100g', formats: 'Diversos', tags: ['rigido', 'neutra'], image: '/images/products/papel_cinza.png' },
  { name: 'Papel Paraná', desc: 'Encadernações, artesanato, maquetes, displays, material gráfico, embalagens e cadernos.', grammage: 'Espessura: 1.0 a 1.5mm, 2.0 a 2.5mm, 3.0 a 4.0mm', formats: 'Diversos', tags: ['rigido', 'neutra'], image: '/images/products/papel_parana.png' },
  { name: 'Papel Auto Copiativo', desc: 'Obtenção de cópias simultâneas ao original sem necessidade do uso de Superbond.', grammage: '80g, 90g, 120g, 150g, 250g, 300g', formats: 'Diversos', tags: ['colorido', 'duplicacao', 'flexivel'], image: '/images/products/papel_autocopiativo.png' },
  { name: 'Papel Adesivo', desc: 'Documentos comerciais, formulários, recibos e vouchers.', grammage: '48 a 55g, 55 a 60g, 70 a 80g e 90g', formats: 'Diversos', tags: ['grafico', 'flexivel', 'neutra'], image: '/images/products/papel_adesivo.png' },
  { name: 'Papel Carbono', desc: 'Documentos manuais, recibos, blocos, formulários comerciais, indústria e artesanato.', grammage: '30 a 80g', formats: 'Diversos', tags: ['duplicacao', 'flexivel', 'neutra'], image: '/images/products/papel_carbono.png' },
  { name: 'Envelope', desc: 'Cartas, cartões postais, convites, currículos, documentos, publicações e catálogos.', grammage: '75 ou 90g', formats: '72x108mm, 114x162mm ou 14x229mm', tags: ['neutra', 'rigido'], image: '/images/products/envelope.png' },
  { name: 'Papel Cartão AG', desc: 'Capa de blocos, serviços gráficos sem impressão de fotos e serviços artesanais em geral.', grammage: '180g', formats: 'Diversos', tags: ['rigido', 'neutra'], image: '/images/products/papel_cartao_ag.png' },
  { name: 'Papel Samagloss', desc: 'Impressos fotográficos, catálogos, brochuras, pôsteres, cartazes, convites.', grammage: '90 a 300g', formats: 'Diversos', tags: ['grafico', 'flexivel', 'neutra'], image: '/images/products/papel_samagloss.png' },
  { name: 'Papel Superbond', desc: 'Talionários, cadernos, blocos, pedidos, formulários, envelopes, impressos em geral.', grammage: '50 a 75g. Formato: 66x96cm', formats: '66x96cm', tags: ['colorido', 'flexivel'], image: '/images/products/papel_superbond.png' },
  { name: 'Cartão Duplex', desc: 'Embalagens, materiais gráficos, etiquetas e tags.', grammage: '250g, 300g, 350g, 400g e acima', formats: 'Diversos', tags: ['neutra','rigido'], image: '/images/products/papel_duplex.png' },
  { name: 'Cartão Triplex', desc: 'Embalagens premium, impressos gráficos, cartões de visita e tags, capas de caderno.', grammage: '250g, 350g, 400g a 450g, 500g e acima', formats: 'Diversos', tags: ['neutra','rigido'], image: '/images/products/papel_triplex.png' },
]

const filteredProducts = computed(() => {
  if (activeFilter.value === 'todos') return products
  return products.filter((p) => p.tags.includes(activeFilter.value))
})

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return
  gsap.from('.products-hero', {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })
})

function setFilter(id: string) {
  if (id === activeFilter.value) return
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    activeFilter.value = id
    return
  }
  gsap.to('.products-grid', {
    opacity: 0,
    duration: 0.25,
    ease: 'power2.in',
    onComplete: () => {
      activeFilter.value = id
      nextTick(() => {
        gsap.to('.products-grid', { opacity: 1, duration: 0.25, ease: 'power2.out' })
      })
    },
  })
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative pt-32 pb-16 overflow-hidden">
      <div class="absolute inset-0 bg-black" />
      <div class="absolute inset-0 bg-[url('/images/produtos_hero.png')] bg-cover bg-center opacity-50" />

      <div class="container mx-auto px-6 relative z-10 products-hero">
        <div class="py-16 text-center max-w-3xl mx-auto">
          <h1 class="font-display text-5xl md:text-6xl font-bold text-white leading-tight">
            Qualidade e Variedade em Cada Folha
          </h1>
          <p class="mt-6 text-lg text-white/80 leading-relaxed">
            Encontre os melhores papéis para suas necessidades profissionais e criativas.
            Escolha Camila Papéis e dê o toque perfeito aos seus projetos!
          </p>
          <NuxtLink
            to="/orcamento"
            class="inline-block mt-8 px-10 py-4 bg-white text-primary-600 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
          >
            Solicite seu orçamento
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="py-16 lg:py-24">
      <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row gap-12">
          <!-- Filters Sidebar -->
          <aside class="lg:w-56 shrink-0">
            <div class="lg:sticky lg:top-28">
              <h3 class="font-semibold text-gray-900 mb-4 text-sm tracking-widest uppercase">
                Filtro
              </h3>
              <div class="flex flex-wrap lg:flex-col gap-2">
                <button
                  v-for="filter in filters"
                  :key="filter.id"
                  :class="[
                    'px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 text-left',
                    activeFilter === filter.id
                      ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  ]"
                  @click="setFilter(filter.id)"
                >
                  {{ filter.name }}
                </button>
              </div>
            </div>
          </aside>

          <!-- Products Grid -->
          <div class="flex-1">
            <div class="products-grid grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <div
                v-for="product in filteredProducts"
                :key="product.name"
                class="product-card group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              >
                <div class="h-40 bg-gray-100 relative overflow-hidden">
                  <img
                    :src="product.image"
                    :alt="`${product.name} — ${product.desc}`"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  >
                  <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                  <div class="absolute bottom-3 left-4">
                    <span class="px-3 py-1 bg-black/40 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                      {{ product.tags[0] }}
                    </span>
                  </div>
                </div>
                <div class="p-6">
                  <h3 class="font-bold text-gray-900 text-lg mb-2 group-hover:text-primary-600 transition-colors duration-300">
                    {{ product.name }}
                  </h3>
                  <p class="text-gray-500 text-sm leading-relaxed mb-4">
                    {{ product.desc }}
                  </p>
                  <div class="space-y-1.5">
                    <p class="text-xs text-gray-400">
                      <span class="font-semibold text-gray-600">Gramaturas:</span> {{ product.grammage }}
                    </p>
                    <p class="text-xs text-gray-400">
                      <span class="font-semibold text-gray-600">Formatos:</span> {{ product.formats }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
