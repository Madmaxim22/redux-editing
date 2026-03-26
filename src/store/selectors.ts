import type { RootState } from './types'

export const selectSortedServices = (state: RootState) => {
  const { field, order } = state.ui.sort
  const factor = order === 'asc' ? 1 : -1

  return [...state.services.items].sort((a, b) => {
    if (field === 'price') {
      return (a.price - b.price) * factor
    }

    return a.name.localeCompare(b.name, 'ru') * factor
  })
}