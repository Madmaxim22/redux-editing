import { nanoid } from 'nanoid'
import { ADD_SERVICE, UPDATE_SERVICE, DELETE_SERVICE, CLEAR_SERVICES } from './actions'
import type { Service } from './types'
import type { addService, updateService, deleteService, clearServices } from './actions'

type ServicesState = {
  items: Service[]
}

const initialState: ServicesState = {
  items: [],
}

type ServicesAction =
  | ReturnType<typeof addService>
  | ReturnType<typeof updateService>
  | ReturnType<typeof deleteService>
  | ReturnType<typeof clearServices>

export function servicesReducer(
  state = initialState,
  action: ServicesAction
): ServicesState {
  switch (action.type) {
    case ADD_SERVICE:
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: nanoid(),
            name: action.payload.name,
            price: action.payload.price,
          },
        ],
      }

    case UPDATE_SERVICE:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, name: action.payload.name, price: action.payload.price }
            : item
        ),
      }

    case DELETE_SERVICE:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      }

    case CLEAR_SERVICES:
      console.log('CLEAR_SERVICES', state)
      return {
        ...state,
        items: [],
      }

    default:
      return state
  }
}