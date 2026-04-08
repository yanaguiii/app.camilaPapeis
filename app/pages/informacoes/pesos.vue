<template>
  <InfoLayout title="Tabelas de peso dos papéis">
    <div class="max-w-4xl mx-auto space-y-12">
      <!-- Papel / 500 folhas -->
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 p-4">
          <h3 class="text-lg font-bold text-white text-center">Papel / 500 folhas</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50">
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Gramas por m²</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase" colspan="2">Pacote 66×96</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase" colspan="2">Pacote 76 × 112</th>
              </tr>
              <tr class="bg-gray-50 border-t border-gray-100">
                <th class="px-4 py-2" />
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Cheio</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Teórico</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Cheio</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Teórico</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="(row, i) in papelRows" :key="i" class="hover:bg-gray-50 transition-colors">
                <td class="px-4 py-2.5 text-sm font-medium text-gray-900">{{ row[0] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[1] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[2] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[3] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[4] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Cartão Duplex e Triplex -->
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 p-4">
          <h3 class="text-lg font-bold text-white text-center">Cartão Duplex e Triplex / 500 folhas</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50">
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Gramas por m²</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase" colspan="2">Pacote 66×96</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase" colspan="2">Pacote 77×113</th>
              </tr>
              <tr class="bg-gray-50 border-t border-gray-100">
                <th class="px-4 py-2" />
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Cheio</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Teórico</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Cheio</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Teórico</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="(row, i) in cartaoRows" :key="i" class="hover:bg-gray-50 transition-colors">
                <td class="px-4 py-2.5 text-sm font-medium text-gray-900">{{ row[0] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[1] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[2] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[3] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[4] || '' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Cartolina -->
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 p-4">
          <h3 class="text-lg font-bold text-white text-center">Cartolina / 100 folhas</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50">
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Gramas por m²</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase" colspan="2">Pacote 50×66</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase" colspan="2">Pacote 55×73</th>
              </tr>
              <tr class="bg-gray-50 border-t border-gray-100">
                <th class="px-4 py-2" />
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Cheio</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Teórico</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Cheio</th>
                <th class="px-4 py-2 text-xs text-gray-400 font-medium">Teórico</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="(row, i) in cartolinaRows" :key="i" class="hover:bg-gray-50 transition-colors">
                <td class="px-4 py-2.5 text-sm font-medium text-gray-900">{{ row[0] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[1] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[2] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[3] }}</td>
                <td class="px-4 py-2.5 text-sm text-gray-500 text-center">{{ row[4] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="text-center">
        <button class="px-8 py-3 bg-primary-500 text-white rounded-full font-semibold hover:bg-primary-600 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30">
          Download
        </button>
      </div>
    </div>
  </InfoLayout>
</template>

<script setup lang="ts">
const papelRows = [
  ['50', '16', '15,84', '22', '21,28'],
  ['56', '18', '17,74', '24', '23,83'],
  ['63', '20', '19,96', '28', '26,81'],
  ['70', '22', '22,18', '30', '29,79'],
  ['75', '24', '23,76', '32', '31,92'],
  ['85', '28', '26,93', '38', '16,18'],
  ['90', '30', '28,51', '40', '38,30'],
  ['115', '38', '36,43', '50', '48,94'],
  ['120', '40', '38,02', '52', '51,07'],
  ['150', '50', '47,52', '64', '63,84'],
  ['170', '56', '53,86', '74', '72,35'],
  ['180', '60', '57,02', '78', '76,61'],
  ['230', '76', '72,86', '100', '97,89'],
  ['240', '80', '76,03', '104', '102,14'],
]

const cartaoRows = [
  ['220', '70', '69,70', '100', ''],
  ['230', '74', '72,86', '105', ''],
  ['250', '80', '79,20', '112', ''],
  ['275', '88', '87,12', '125', ''],
  ['280', '90', '88,70', '128', ''],
  ['300', '97', '95,04', '135', ''],
  ['325', '106', '102,96', '150', ''],
  ['330', '108', '104,54', '146', ''],
  ['350', '115', '110,88', '155', ''],
  ['370', '120', '117,22', '167', ''],
  ['400', '130', '126,72', '180', ''],
  ['450', '145', '142,56', '200', ''],
]

const cartolinaRows = [
  ['180', '6', '5,4', '8', '7,23'],
  ['240', '8', '7,2', '10', '9,64'],
  ['290', '10', '8,7', '12', '11,64'],
]
</script>
