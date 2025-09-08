/*
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProjectStorage } from '@/composables/useProjectStorage'
import { useProjects } from '@/composables/useProjects'

// Mockoljuk a localStorage-t
const localStorageMock = (() => {
  let store = {}
  return {
    getItem(key) { return store[key] || null },
    setItem(key, value) { store[key] = value.toString() },
    clear() { store = {} }
  }
})()

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock })

describe('useProjects composable', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('should add, update and delete project', () => {
    const storage = useProjectStorage()
    const { addProject, updateProject, deleteProject, projects } = useProjects()

    // Add
    addProject({ name: 'Projekt 1', description: '', startDate: '', budget: 100 })
    expect(projects.value.length).toBe(1)
    expect(projects.value[0].name).toBe('Projekt 1')

    // Update
    updateProject(0, { name: 'Projekt 1 módosítva', description: '', startDate: '', budget: 200 })
    expect(projects.value[0].name).toBe('Projekt 1 módosítva')
    expect(projects.value[0].budget).toBe(200)

    // Delete
    deleteProject(0)
    expect(projects.value.length).toBe(0)
  })
})
  */
import { describe, it, expect, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useProjectStorage } from "@/composables/useProjectStorage";

// Mock LocalStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem(key) {
      return store[key] || null;
    },
    setItem(key, value) {
      store[key] = value.toString();
    },
    clear() {
      store = {};
    },
  };
})();
Object.defineProperty(globalThis, "localStorage", { value: localStorageMock });

describe("useProjectStorage store", () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it("should add, update and delete project", () => {
    const store = useProjectStorage();

    // Add
    store.addProject({
      name: "Projekt 1",
      description: "Leírás",
      startDate: "2025-01-01",
      budget: 100,
    });
    expect(store.projects.length).toBe(1);
    expect(store.projects[0].name).toBe("Projekt 1");

    // Update
    store.updateProject(0, {
      name: "Projekt 1 módosítva",
      description: "Új leírás",
      startDate: "2025-01-05",
      budget: 200,
    });
    expect(store.projects[0].name).toBe("Projekt 1 módosítva");
    expect(store.projects[0].budget).toBe(200);

    // Delete
    store.deleteProject(0);
    expect(store.projects.length).toBe(0);
  });

  it("should not add null project", () => {
    const store = useProjectStorage();

    store.addProject(null);
    expect(store.projects.length).toBe(0);
  });
});
