<template>
  <InfoLayout title="Tabela dos formatos padronizados de papel">
    <div class="max-w-4xl mx-auto">
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 p-4">
          <h3 class="text-lg font-bold text-white text-center">Formatos padronizados de papel</h3>
        </div>
        <!-- Cards mobile -->
        <div class="sm:hidden p-5 space-y-6">
          <div>
            <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Tipo A (em cm)</p>
            <div class="space-y-1">
              <div v-for="row in formatRows.filter(r => r.a_name)" :key="row.a_name" class="flex justify-between bg-gray-50 rounded-xl px-4 py-3 text-sm">
                <span class="font-medium text-gray-900">{{ row.a_name }}</span>
                <span class="text-gray-500">{{ row.a_size }}</span>
              </div>
            </div>
          </div>
          <div>
            <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Tipo B (em cm)</p>
            <div class="space-y-1">
              <div v-for="row in formatRows.filter(r => r.b_name)" :key="row.b_name" class="flex justify-between bg-gray-50 rounded-xl px-4 py-3 text-sm">
                <span class="font-medium text-gray-900">{{ row.b_name }}</span>
                <span class="text-gray-500">{{ row.b_size }}</span>
              </div>
            </div>
          </div>
          <div>
            <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Outros (em cm)</p>
            <div class="space-y-1">
              <div v-for="row in formatRows.filter(r => r.other_name)" :key="row.other_name" class="flex justify-between bg-gray-50 rounded-xl px-4 py-3 text-sm">
                <span class="font-medium text-gray-900">{{ row.other_name }}</span>
                <span class="text-gray-500">{{ row.other_size }}</span>
              </div>
            </div>
          </div>
        </div>
        <!-- Tabela desktop -->
        <div class="hidden sm:block overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50">
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo A (em cm)</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider" />
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo B (em cm)</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider" />
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Outros (em cm)</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider" />
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="(row, i) in formatRows" :key="i" class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-3 text-sm font-medium text-gray-900">{{ row.a_name }}</td>
                <td class="px-6 py-3 text-sm text-gray-500">{{ row.a_size }}</td>
                <td class="px-6 py-3 text-sm font-medium text-gray-900">{{ row.b_name }}</td>
                <td class="px-6 py-3 text-sm text-gray-500">{{ row.b_size }}</td>
                <td class="px-6 py-3 text-sm font-medium text-gray-900">{{ row.other_name }}</td>
                <td class="px-6 py-3 text-sm text-gray-500">{{ row.other_size }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </InfoLayout>
</template>

<script setup lang="ts">
const formatRows = [
  { a_name: 'A0', a_size: '84,1 × 118,9', b_name: 'B3', b_size: '35,3 × 50,0', other_name: 'US Letter', other_size: '21,5 × 27,9' },
  { a_name: 'A1', a_size: '84,1 × 59,4', b_name: 'B4', b_size: '25,0 × 35,3', other_name: 'US Legal', other_size: '21,5 × 35,5' },
  { a_name: 'A2', a_size: '42,0 × 59,4', b_name: 'B5', b_size: '17,6 × 25,0', other_name: 'Tablóide', other_size: '27,9 × 43,1' },
  { a_name: 'A3', a_size: '42,0 × 29,7', b_name: '', b_size: '', other_name: 'Jornal', other_size: '33,0 × 53,0' },
  { a_name: 'A4', a_size: '21,0 × 29,7', b_name: '', b_size: '', other_name: '', other_size: '' },
  { a_name: 'A5', a_size: '21,0 × 14,8', b_name: '', b_size: '', other_name: '', other_size: '' },
  { a_name: 'A6', a_size: '10,5 × 14,8', b_name: '', b_size: '', other_name: '', other_size: '' },
  { a_name: 'A7', a_size: '10,5 × 7,4', b_name: '', b_size: '', other_name: '', other_size: '' },
  { a_name: 'A8', a_size: '5,2 × 7,4', b_name: '', b_size: '', other_name: '', other_size: '' },
  { a_name: 'A9', a_size: '5,2 × 3,7', b_name: '', b_size: '', other_name: '', other_size: '' },
  { a_name: 'A10', a_size: '2,6 × 3,7', b_name: '', b_size: '', other_name: '', other_size: '' },
  { a_name: 'A11', a_size: '2,6 × 1,8', b_name: '', b_size: '', other_name: '', other_size: '' },
]
</script>
