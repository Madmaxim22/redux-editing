/**
 * Модель услуги в списке.
 */
export interface Service {
  id: string
  name: string
  price: number
}

/**
 * Сценарий подтверждения в модальном окне.
 */
export type ConfirmIntent =
  | { type: 'deleteOne'; id: string }
  | { type: 'clearAll' }
  | null

/**
 * Доступные поля сортировки услуг.
 */
export type SortField = 'name' | 'price'

/**
 * Направление сортировки.
 */
export type SortOrder = 'asc' | 'desc'

/**
 * Корневой тип состояния Redux store.
 */
export interface RootState {
  services: {
    items: Service[]
  }
  form: {
    name: string
    price: string
    editingId: string | null
    errors: {
      name?: string
      price?: string
    }
  }
  ui: {
    confirm: {
      isOpen: boolean
      title: string
      message: string
      intent: ConfirmIntent
    }
    sort: {
      field: SortField
      order: SortOrder
    }
  }
}