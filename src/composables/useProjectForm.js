import { ref, watch } from 'vue'
import { useProjectStorage } from '@/composables/useProjectStorage'
import { useValidation } from '@/composables/useValidation'
import { isValidName, isValidBudget } from '@/utils/projectHelper'

export function useProjectForm(project = null, emit = null) {
  const { addProject, updateProject } = useProjectStorage()
  const { notifyError, notifySuccess } = useValidation()

  const name = ref('')
  const description = ref('')
  const startDate = ref('')
  const budget = ref(null)

  if (project) {
    watch(
      () => project,
      (p) => {
        if (p) {
          name.value = p.name
          description.value = p.description
          startDate.value = p.startDate
          budget.value = p.budget
        }
      },
      { immediate: true }
    )
  }

  const resetForm = () => {
    name.value = ''
    description.value = ''
    startDate.value = ''
    budget.value = null
  }

  const submitForm = () => {
    const budgetNumber = Number(budget.value)
    let hasError = false

    if (!isValidName(name.value)) { notifyError('A projekt neve kötelező.'); hasError = true }
    if (!isValidBudget(budgetNumber)) { notifyError('A költségvetésnek pozitív számnak kell lennie.'); hasError = true }
    if (hasError) return

    if (project && emit) {
      updateProject(project.index, { name: name.value, description: description.value, startDate: startDate.value, budget: budgetNumber })
      notifySuccess('Projekt sikeresen módosítva!')
      emit('saved')
    } else {
      addProject({ name: name.value, description: description.value, startDate: startDate.value, budget: budgetNumber })
      resetForm()
      notifySuccess('Projekt sikeresen hozzáadva!')
    }
  }

  return {
    name, description, startDate, budget, submitForm, resetForm
  }
}
