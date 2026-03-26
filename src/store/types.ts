export interface Service {
  id: string
  name: string
  price: number
}

export type ConfirmIntent =
  | { type: 'deleteOne'; id: string }
  | { type: 'clearAll' }
  | null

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
  }
}