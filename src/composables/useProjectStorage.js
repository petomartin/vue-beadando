/*
import { reactive, watch } from 'vue'

export function useProjectStorage() {
  // Betöltés LocalStorage-ból
  const projects = reactive(JSON.parse(localStorage.getItem('projects') || '[]'))

  // Figyelés és mentés LocalStorage-ba
  watch(projects, (newProjects) => {
    localStorage.setItem('projects', JSON.stringify(newProjects))
  }, { deep: true })

  return { projects }
}
*/
/*
import { defineStorage } from 'pinia'
import { createProject } from '@/types/project'

export const useProjectStorage = defineStorage('projectStorage', {
  state: () => ({
    // induláskor beolvassa a localStorage-ból, ha nincs adat akkor üres tömb
    projects: JSON.parse(localStorage.getItem('projects') || '[]')
  }),
  actions: {
    addProject(project) {
      this.projects.push(createProject(project))
      this.saveToStorage()
    },
    updateProject(index, project) {
      this.projects[index] = createProject(project)
      this.saveToStorage()
    },
    deleteProject(index) {
      this.projects.splice(index, 1)
      this.saveToStorage()
    },
    saveToStorage() {
      localStorage.setItem('projects', JSON.stringify(this.projects))
    }
  }
})
*/
import { defineStore } from 'pinia'
import { createProject } from '@/types/project'

export const useProjectStorage = defineStore('projectStorage', {
  state: () => ({
    // Betöltés LocalStorage-ból, csak érvényes elemeket megtartva
    projects: (JSON.parse(localStorage.getItem('projects') || '[]') || []).filter(p => p)
  }),
  actions: {
    addProject(project) {
      if (!project) return
      this.projects.push(createProject(project))
      this.saveToStorage()
    },
    updateProject(index, project) {
      if (!project) return
      this.projects[index] = createProject(project)
      this.saveToStorage()
    },
    deleteProject(index) {
      this.projects.splice(index, 1)
      this.saveToStorage()
    },
    saveToStorage() {
      localStorage.setItem('projects', JSON.stringify(this.projects))
    }
  }
})