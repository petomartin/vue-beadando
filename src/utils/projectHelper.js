
/**
 * Formázott dátum
 * @param {string} dateStr - ISO string vagy 'YYYY-MM-DD'
 * @returns {string} pl.: "2025. szeptember 5."
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }).format(date)
}

/**
 * Formázott költségvetés
 * @param {number} value
 * @returns {string} pl.: "1 000 Ft"
 */
export const formatCurrency = (value) => {
  if (value === null || value === undefined) return ''
  return new Intl.NumberFormat('hu-HU', { style: 'currency', currency: 'HUF' }).format(value)
}

/**
 * Érvényes költségvetés
 * @param {number} value
 * @returns {boolean}
 */
export const isValidBudget = (value) => {
  return typeof value === 'number' && value > 0
}

/**
 * Érvényes név
 * @param {string} name
 * @returns {boolean}
 */
export const isValidName = (name) => {
  return typeof name === 'string' && name.trim().length > 0
}
