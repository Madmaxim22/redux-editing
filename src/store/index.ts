import { combineReducers, createStore } from 'redux'
import { servicesReducer } from './servicesReducer.ts'
import { formReducer } from './formReducer.ts'
import { uiReducer } from './uiReducer.ts'
import { loadPersistedState, savePersistedState } from './localStorage.ts'

const rootReducer = combineReducers({
  services: servicesReducer,
  form: formReducer,
  ui: uiReducer,
})

type AppState = ReturnType<typeof rootReducer>
const preloadedState = loadPersistedState()

export const store = createStore(rootReducer as never, preloadedState as never)

store.subscribe(() => {
  savePersistedState(store.getState() as AppState)
})
export type AppDispatch = typeof store.dispatch