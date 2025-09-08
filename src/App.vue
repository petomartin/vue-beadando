<script setup>
import { provide } from "vue";
import Navbar from "./components/Navbar.vue";
import { useProjectStorage } from "./composables/useProjectStorage.js";

const { projects } = useProjectStorage();
provide("projects", projects);
</script>

<template>
  <Navbar />
  <router-view />
</template>
