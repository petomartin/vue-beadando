import { ref, computed } from 'vue'
import { formatDate, formatCurrency } from '@/utils/projectHelper'

export function useFilters(items, fields) {
  const searchQuery = ref('')
  const filterField = ref(fields[0] || 'name')

  const filteredItems = computed(() => {
    if (!searchQuery.value) return items.value
    const query = searchQuery.value.toLowerCase()
    return items.value.filter(item => {
      switch (filterField.value) {
        case 'name': return item.name?.toLowerCase().includes(query)
        case 'description': return item.description?.toLowerCase().includes(query)
        case 'date': return formatDate(item.startDate).toLowerCase().includes(query)
        case 'budget': return formatCurrency(item.budget).toLowerCase().includes(query)
        default: return true
      }
    })
  })

  return {
    searchQuery,
    filterField,
    filteredItems
  }
}
