// Уникальный ключ, под которым мы храним состояние приложения в localStorage.
const STORAGE_KEY = 'redux-editing-state'

// Тип состояния, которое мы реально сохраняем между перезагрузками.
// Берем только "services" и "ui", потому что "form" (поля ввода) обычно не нужно восстанавливать.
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

// Функция подготавливает "безопасный" UI-срез состояния:
// модалка подтверждения всегда закрыта, чтобы после перезагрузки не показывать случайный старый диалог.
const normalizeUi = (ui: PersistedStateShape['ui']): PersistedStateShape['ui'] => {
  // Возвращаем копию ui с принудительно сброшенным confirm.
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

// Загружает предварительное состояние из localStorage.
// Возвращает объект для preloadedState в createStore или undefined, если данных нет/они некорректные.
export const loadPersistedState = (): Partial<PersistedStateShape> | undefined => {
  try {
    // Читаем JSON-строку по ключу.
    const raw = localStorage.getItem(STORAGE_KEY)

    // Если данных еще нет, просто возвращаем undefined.
    if (!raw) {
      return undefined
    }

    // Парсим строку в объект.
    const parsed = JSON.parse(raw) as PersistedStateShape

    // Возвращаем только нужные срезы и нормализованный ui.
    return {
      services: parsed.services,
      ui: normalizeUi(parsed.ui),
    }
  } catch {
    // Любая ошибка (битый JSON, недоступный localStorage) приводит к мягкому fallback.
    return undefined
  }
}

// Сохраняет состояние в localStorage.
// На вход принимает полное состояние store, но сохраняет только нужные срезы.
export const savePersistedState = (state: PersistedStateShape): void => {
  try {
    // Формируем объект, который хотим положить в хранилище.
    const payload: PersistedStateShape = {
      services: state.services,
      ui: normalizeUi(state.ui),
    }

    // Сериализуем и записываем по ключу.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Игнорируем ошибки записи, чтобы не ломать работу приложения.
  }
}
