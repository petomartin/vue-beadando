/**
 * Project típus
 * @typedef {Object} Project
 * @property {number} id - Egyedi azonosító
 * @property {string} name - Projekt neve
 * @property {string} description - Rövid leírás
 * @property {string} startDate - Kezdési dátum
 * @property {number} budget - Költségvetés
 */
/**
 * Projekt létrehozása alapértelmezett értékekkel
 * @param {Object} params
 * @param {string} params.name
 * @param {string} [params.description]
 * @param {string} [params.startDate]
 * @param {number} [params.budget]
 * @returns {Project}
 */
export function createProject({
  name,
  description = "",
  startDate = "",
  budget = 0,
}) {
  return {
    id: Date.now(),
    name,
    description,
    startDate,
    budget,
  };
}
