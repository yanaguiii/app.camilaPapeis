<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const tips = [
  {
    title: 'Armazenagem',
    text: 'Para um melhor resultado e qualidade de impressão, recomenda-se conservar o papel no depósito, antes de imprimi-lo, pelo menos de 12 a 24 horas para que este seja aclimatado com a umidade ambiente.',
    image: '/images/dicas/caixas.png',
    reverse: false,
  },
  {
    title: 'Saturação',
    text: 'Recomenda-se que a soma dos percentuais de cores em cromia (C+M+Y+K) não ultrapasse 320%, caso contrário o impresso ficará saturado e comprometerá sua qualidade.',
    image: '/images/dicas/cores_cubos.png',
    reverse: true,
  },
  {
    title: 'Cores Chapadas',
    text: 'Nos chapados com 100% preto recomenda-se "calçá-lo" (usar mais uma cor de base) com pelo menos 30% de ciano. Isso irá garantir uma maior intensidade no tom do preto. Esse "calço" não é necessário quando se usa cores Pantone® + preto.',
    image: '/images/dicas/azul_preto.png',
    reverse: false,
  },
  {
    title: 'Arquivos',
    text: 'Ao receber os arquivos é importante conferir se as imagens estão em escala CMYK com resolução de 300 dpi. Caso haja alguma imagem em padrão RGB recomenda-se devolver o arquivo para a correta conversão em CMYK.',
    image: '/images/dicas/revistas.png',
    reverse: true,
  },
  {
    title: 'Umidade e Temperatura',
    text: 'Recomenda-se manter o papel com a embalagem à prova de umidade (embalagem original do fabricante) até o momento do refile/impressão e entre uma entrada de máquina e outra. Desta forma, não haverá troca de umidade entre o papel e o ambiente da sala de impressão.',
    image: '/images/dicas/vidro_umido.png',
    reverse: false,
  },
  {
    title: 'Papéis de baixa gramatura',
    text: 'Recomenda-se não utilizar papéis de baixa gramatura em trabalhos com muita carga de tinta, evitando-se assim problemas como transparência e perda de registro. Outro aspecto importante para evitar problemas com perda de registro em papéis de baixa gramatura, o sentido de fibra, se atentar sempre à alimentação da impressora.',
    image: '/images/dicas/impressora.png',
    reverse: true,
  },
  {
    title: 'Escala Pantone',
    text: 'Ao utilizar a escala Pantone® observe sempre se a cor solicitada está de acordo com o tipo de papel especificado. A escala Pantone® com a letra "U" (uncoated) refere-se à impressão em papéis não-revestidos, assim como o Pantone® com a letra "C" (coated) refere-se à impressão em papéis revestidos.',
    image: '/images/dicas/escala_cores.png',
    reverse: false,
  },
  {
    title: 'Solid to process',
    text: 'Através da tabela denominada "solid to process" é possível se obter a combinação em cromia (CMYK) de uma determinada cor Pantone®. Este recurso oferece uma equiparação cromática aproximada, ou seja, haverá sempre uma variação, já que as cores Pantone® são muito mais limpas do que as cores obtidas dentro da escala CMYK.',
    image: '/images/dicas/pantone.png',
    reverse: true,
  },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)

  document.querySelectorAll('.tip-card').forEach((el) => {
    gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    })
  })
})
</script>

<template>
  <InfoLayout title="Dicas">
    <div class="max-w-4xl mx-auto space-y-12">
      <div
        v-for="tip in tips"
        :key="tip.title"
        class="tip-card grid md:grid-cols-2 gap-8 items-center"
      >
        <!-- Image -->
        <div
          :class="[
            'aspect-[4/3] rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden',
            tip.reverse ? 'md:order-2' : ''
          ]"
        >
          <img
            :src="tip.image"
            :alt="tip.title"
            class="w-full h-full object-cover"
          >
        </div>

        <!-- Content -->
        <div :class="tip.reverse ? 'md:order-1' : ''">
          <h3 class="font-display text-2xl font-bold text-gray-900 mb-4">
            {{ tip.title }}
          </h3>
          <p class="text-gray-500 leading-relaxed">
            {{ tip.text }}
          </p>
        </div>
      </div>
    </div>
  </InfoLayout>
</template>
