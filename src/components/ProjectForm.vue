<script setup>
import { useProjectForm } from "@/composables/useProjectForm";
import AppTextInput from "@/components/AppTextInput.vue";

const { name, description, startDate, budget, submitForm } = useProjectForm();
</script>

<template>
  <div
    class="max-w-lg w-full mx-auto bg-stone-100 shadow-md rounded-xl p-6 font-serif"
  >
    <h2 class="text-xl font-bold mb-4 text-center text-gray-800">
      Új projekt hozzáadása
    </h2>
    <form @submit.prevent="submitForm" class="space-y-4">
      <AppTextInput v-model="name" label="Projekt neve *" />
      <AppTextInput
        v-model="description"
        label="Leírás"
        type="textarea"
        rows="3"
      />
      <AppTextInput v-model="startDate" label="Kezdési dátum" type="date" />
      <AppTextInput
        v-model="budget"
        label="Költségvetés"
        type="number"
        :min="1"
      />

      <div class="flex justify-center mt-3">
        <button
          type="submit"
          class="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium rounded-lg group bg-gradient-to-br from-teal-300 to-lime-300 group-hover:from-teal-300 group-hover:to-lime-300 focus:ring-4 focus:outline-none focus:ring-lime-200"
        >
          <span
            class="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white text-black rounded-md group-hover:bg-transparent"
          >
            Mentés
          </span>
        </button>
      </div>
    </form>
  </div>
</template>
