<script setup>
import ProjectTable from "@/components/ProjectTable.vue";
import ProjectEditForm from "./ProjectEditForm.vue";
import { useProjectStorage } from "@/composables/useProjectStorage";
import { useFilters } from "@/composables/useFilters";
import { useValidation } from "@/composables/useValidation";
import { ref } from "vue";
import { storeToRefs } from "pinia";

const projectStore = useProjectStorage();
const { projects } = storeToRefs(projectStore);
const { deleteProject } = projectStore;
const { notifySuccess } = useValidation();
const editIndex = ref(null);

const { searchQuery, filterField, filteredItems } = useFilters(projects, [
  "name",
  "description",
  "date",
  "budget",
]);

// Szerkesztés
const startEdit = (index) => {
  editIndex.value = index;
};

// Törlés
const handleDelete = (index) => {
  deleteProject(index);
  notifySuccess("Projekt sikeresen törölve!");
};
</script>

<template>
  <div class="max-w-4xl mx-auto mt-6">
    <h2 class="text-xl font-bold mb-4 font-serif">Projektek Listája</h2>

    <!-- kereső és szűrő -->
    <div class="flex flex-col sm:flex-row mb-4 max-w-lg mx-auto gap-2">
      <select
        v-model="filterField"
        class="p-2.5 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg sm:rounded-l-lg focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="name">Név</option>
        <option value="description">Leírás</option>
        <option value="date">Dátum</option>
        <option value="budget">Költségvetés</option>
      </select>
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Keresés..."
        class="p-2.5 w-full text-sm text-gray-900 bg-white border border-gray-300 rounded-lg sm:rounded-r-lg focus:ring-blue-500 focus:border-blue-500 sans-serif"
      />
    </div>

    <ProjectTable
      :projects="filteredItems"
      :onEdit="startEdit"
      :onDelete="handleDelete"
    />

    <ProjectEditForm
      v-if="editIndex !== null"
      :project="projects[editIndex]"
      :index="editIndex"
      @saved="editIndex = null"
    />
  </div>
</template>
