import { OPEN_CONFIRM, CLOSE_CONFIRM, SET_SORT } from './actions'
import type { openConfirm, closeConfirm, setSort } from './actions'
import type { ConfirmIntent, SortField, SortOrder } from './types'

type UiState = {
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

const initialState: UiState = {
  confirm: {
    isOpen: false,
    title: '',
    message: '',
    intent: null,
  },
  sort: {
    field: 'name',
    order: 'asc',
  },
}

type UiAction = ReturnType<typeof openConfirm> 
  | ReturnType<typeof closeConfirm> 
  | ReturnType<typeof setSort>

export function uiReducer(state = initialState, action: UiAction): UiState {
  switch (action.type) {
    case OPEN_CONFIRM:
      return {
        ...state,
        confirm: {
          isOpen: true,
          title: action.payload.title,
          message: action.payload.message,
          intent: action.payload.intent,
        },
      }

    case CLOSE_CONFIRM:
      return {
        ...state,
        confirm: {
          isOpen: false,
          title: '',
          message: '',
          intent: null,
        },
      }

    case SET_SORT:
      return {
        ...state,
        sort: action.payload,
      }

    default:
      return state
  }
}