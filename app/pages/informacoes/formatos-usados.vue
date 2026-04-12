<template>
  <InfoLayout title="Tabela dos formatos mais usados de papel">
    <div class="max-w-4xl mx-auto">
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 p-4">
          <h3 class="text-lg font-bold text-white text-center">Formatos mais usados</h3>
        </div>
        <!-- Cards mobile -->
        <div class="sm:hidden divide-y divide-gray-100">
          <div v-for="(row, i) in rows" :key="i" class="px-5 py-4">
            <p class="text-sm font-bold text-primary-600 mb-2">Formato {{ row.formato }}</p>
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">660 × 990:</span>
              <span class="font-medium text-gray-900">{{ row.size660 }}</span>
            </div>
            <div class="flex justify-between text-sm mt-1">
              <span class="text-gray-400">760 × 1120:</span>
              <span class="font-medium text-gray-900">{{ row.size760 }}</span>
            </div>
          </div>
        </div>
        <!-- Tabela desktop -->
        <div class="hidden sm:block overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50">
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Formato</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">660 × 990 Bruto</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">760 × 1120 Bruto</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="(row, i) in rows" :key="i" class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-3 text-sm font-medium text-gray-900">{{ row.formato }}</td>
                <td class="px-6 py-3 text-sm text-gray-500">{{ row.size660 }}</td>
                <td class="px-6 py-3 text-sm text-gray-500">{{ row.size760 }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </InfoLayout>
</template>

<script setup lang="ts">
const rows = [
  { formato: '2', size660: '480 × 660', size760: '560 × 760' },
  { formato: '3', size660: '320 × 660', size760: '760 × 373' },
  { formato: '4', size660: '330 × 480', size760: '760 × 280' },
  { formato: '4', size660: '240 × 660', size760: '380 × 560' },
  { formato: '6', size660: '220 × 480', size760: '253 × 560' },
  { formato: '6', size660: '320 × 330', size760: '380 × 373' },
  { formato: '8', size660: '240 × 330', size760: '280 × 380' },
  { formato: '9', size660: '220 × 320', size760: '253 × 373' },
  { formato: '10', size660: '215 × 265', size760: '253 × 307' },
  { formato: '10', size660: '192 × 330', size760: '227 × 380' },
  { formato: '11', size660: '210 × 250', size760: '220 × 320' },
  { formato: '12', size660: '220 × 240', size760: '253 × 280' },
  { formato: '15', size660: '192 × 220', size760: '224 × 253' },
  { formato: '16', size660: '165 × 240', size760: '190 × 280' },
  { formato: '18', size660: '160 × 220', size760: '186 × 253' },
  { formato: '20', size660: '165 × 192', size760: '190 × 224' },
  { formato: '21', size660: '137 × 220', size760: '160 × 253' },
  { formato: '24', size660: '120 × 220', size760: '140 × 253' },
  { formato: '25', size660: '132 × 192', size760: '152 × 224' },
  { formato: '30', size660: '110 × 192', size760: '152 × 186' },
  { formato: '32', size660: '120 × 165', size760: '140 × 190' },
  { formato: '36', size660: '110 × 160', size760: '126 × 186' },
]
</script>
