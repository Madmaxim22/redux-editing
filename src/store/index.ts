import { combineReducers, createStore } from 'redux'
import { servicesReducer } from './servicesReducer.ts'
import { formReducer } from './formReducer.ts'

const rootReducer = combineReducers({
  services: servicesReducer,
  form: formReducer,
})

export const store = createStore(rootReducer)
export type AppDispatch = typeof store.dispatch