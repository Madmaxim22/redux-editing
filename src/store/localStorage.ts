/**
 * Ключ для хранения состояния приложения в localStorage.
 */
const STORAGE_KEY = 'redux-editing-state'

/**
 * Срез состояния, который сохраняется между перезагрузками.
 * Форма не сохраняется, чтобы не восстанавливать временный ввод.
 */
export type PersistedStateShape = {
  services: {
    items: Array<{
      id: string
      name: string
      price: number
    }>
  }
  ui: {
    confirm: {
      isOpen: boolean
      title: string
      message: string
      intent:
        | { type: 'deleteOne'; id: string }
        | { type: 'clearAll' }
        | null
    }
    sort: {
      field: 'name' | 'price'
      order: 'asc' | 'desc'
    }
  }
}

/**
 * Нормализует UI-состояние перед сохранением/восстановлением.
 * Модалка подтверждения принудительно закрывается.
 *
 * @param ui UI-срез persisted state.
 * @returns Безопасная копия UI-состояния.
 */
const normalizeUi = (ui: PersistedStateShape['ui']): PersistedStateShape['ui'] => {
  return {
    ...ui,
    confirm: {
      isOpen: false,
      title: '',
      message: '',
      intent: null,
    },
  }
}

/**
 * Загружает предварительное состояние из localStorage.
 *
 * @returns Объект для preloadedState или `undefined`, если данных нет/они невалидны.
 */
export const loadPersistedState = (): Partial<PersistedStateShape> | undefined => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return undefined
    }

    const parsed = JSON.parse(raw) as PersistedStateShape

    return {
      services: parsed.services,
      ui: normalizeUi(parsed.ui),
    }
  } catch {
    return undefined
  }
}

/**
 * Сохраняет состояние в localStorage.
 *
 * @param state Полное состояние, из которого сохраняются только нужные срезы.
 */
export const savePersistedState = (state: PersistedStateShape): void => {
  try {
    const payload: PersistedStateShape = {
      services: state.services,
      ui: normalizeUi(state.ui),
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
  }
}
