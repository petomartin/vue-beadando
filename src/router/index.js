import { createRouter, createWebHistory } from 'vue-router'
import ProjectFormView from '@/views/ProjectFormView.vue'
import ProjectListView from '@/views/ProjectListView.vue'
import ProjectEditView from '@/views/ProjectEditView.vue'

const routes = [
  { path: '/', redirect: '/uj-projekt' },
  { path: '/projektek', component: ProjectListView },
  { path: '/uj-projekt', component: ProjectFormView },
  { path: '/projektek/:id/edit', component: ProjectEditView }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
