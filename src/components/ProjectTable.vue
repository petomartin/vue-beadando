<script setup>
import { formatDate, formatCurrency } from "@/utils/projectHelper";

const props = defineProps({
  projects: Array,
  onEdit: Function,
  onDelete: Function,
});
</script>

<template>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg bg-white">
    <table class="w-full text-sm text-left text-gray-700 font-sans">
      <thead class="text-xs text-gray-700 uppercase bg-gray-100 font-sans">
        <tr>
          <th scope="col" class="px-6 py-3">Név</th>
          <th scope="col" class="px-6 py-3">Leírás</th>
          <th scope="col" class="px-6 py-3">Kezdés</th>
          <th scope="col" class="px-6 py-3">Költségvetés</th>
          <th scope="col" class="px-6 py-3 text-right">Műveletek</th>
        </tr>
      </thead>
      <tbody class="font-sans">
        <tr
          v-for="(p, i) in projects"
          :key="i"
          class="bg-white border-b border-gray-200 hover:bg-gray-50"
        >
          <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
            {{ p?.name }}
          </td>
          <td class="px-6 py-4">
            {{ p?.description }}
          </td>
          <td class="px-6 py-4">
            {{ formatDate(p?.startDate) }}
          </td>
          <td class="px-6 py-4">
            {{ formatCurrency(p?.budget) }}
          </td>
          <td class="px-6 py-4 text-right space-x-4">
            <a
              href="#"
              @click.prevent="onEdit(i)"
              class="font-medium text-blue-600 hover:underline"
            >
              Módosítás
            </a>
            <a
              href="#"
              @click.prevent="onDelete(i)"
              class="font-medium text-red-600 hover:underline"
            >
              Törlés
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
