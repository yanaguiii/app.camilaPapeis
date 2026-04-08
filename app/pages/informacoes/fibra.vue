<template>
  <InfoLayout title="Como deve estar o sentido da fibra">
    <div class="max-w-4xl mx-auto">
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 p-6">
          <h3 class="text-xl font-bold text-white">Sentido da Fibra</h3>
        </div>
        <div class="p-8 space-y-6">
          <p class="text-gray-600 leading-relaxed">
            Em impressoras planas, é importante observar que a fibra do papel esteja paralela aos cilindros da impressora. Isso evita problemas como fuga de registro, encanoamento, fichamento, entre outros. Esta recomendação não é válida para impressoras alimentadas por bobinas (rotativas).
          </p>

          <div class="bg-primary-50 rounded-xl p-6">
            <h4 class="font-bold text-primary-700 text-lg mb-3">Como identificar o sentido da fibra</h4>
            <p class="text-gray-600 leading-relaxed">
              A maioria dos fabricantes de papel identifica o sentido da fibra nos rótulos ou embalagem dos produtos. É importante ficar atento, pois ao refilar uma folha inteira para utilizar o formato meia folha, inverte-se o sentido da fibra (na alimentação da impressora, não estará mais paralelo aos cilindros).
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-6 mt-8">
            <div class="bg-green-50 rounded-xl p-6 border border-green-200">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="font-bold text-green-800">Recomendado</span>
              </div>
              <p class="text-sm text-green-700">
                Fibra no sentido maior (folha inteira) — fibra paralela ao cilindro
              </p>
            </div>
            <div class="bg-red-50 rounded-xl p-6 border border-red-200">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <span class="font-bold text-red-800">Não recomendado</span>
              </div>
              <p class="text-sm text-red-700">
                Fibra perpendicular ao cilindro
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-8 text-center">
        <button class="px-8 py-3 bg-primary-500 text-white rounded-full font-semibold hover:bg-primary-600 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30">
          Download
        </button>
      </div>
    </div>
  </InfoLayout>
</template>
