<script setup>
import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import ProjectEditForm from "@/components/ProjectEditForm.vue";
import { useProjectStorage } from "@/composables/useProjectStorage";

const route = useRoute();
const { projects } = useProjectStorage();

const projectIndex = computed(() => {
  const id = Number(route.params.id);
  return projects.value.findIndex((p) => p.id === id);
});

const project = computed(() => {
  if (projectIndex.value !== -1) return projects.value[projectIndex.value];
  return null;
});
</script>

<template>
  <div class="p-6">
    <ProjectEditForm
      v-if="project"
      :project="project"
      :index="projectIndex"
      @saved="$router.push('/projektek')"
    />
    <p v-else class="text-center text-red-500">A projekt nem található.</p>
  </div>
</template>
