import { combineReducers, createStore } from 'redux'
import { servicesReducer } from './servicesReducer.ts'
import { formReducer } from './formReducer.ts'
import { uiReducer } from './uiReducer.ts'
import { loadPersistedState, savePersistedState } from './localStorage.ts'

/**
 * Корневой редьюсер приложения.
 */
const rootReducer = combineReducers({
  services: servicesReducer,
  form: formReducer,
  ui: uiReducer,
})

/**
 * Выведенный тип всего состояния Redux store.
 */
type AppState = ReturnType<typeof rootReducer>

/**
 * Предзагруженное состояние из localStorage (если доступно).
 */
const preloadedState = loadPersistedState()

/**
 * Экземпляр Redux store с восстановленным состоянием.
 */
export const store = createStore(rootReducer as never, preloadedState as never)

store.subscribe(() => {
  savePersistedState(store.getState() as AppState)
})

/**
 * Тип диспетчера Redux для корректной типизации dispatch.
 */
export type AppDispatch = typeof store.dispatch