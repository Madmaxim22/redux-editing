import { OPEN_CONFIRM, CLOSE_CONFIRM } from './actions'
import type { openConfirm, closeConfirm } from './actions'
import type { ConfirmIntent } from './types'

type UiState = {
  confirm: {
    isOpen: boolean
    title: string
    message: string
    intent: ConfirmIntent
  }
}

const initialState: UiState = {
  confirm: {
    isOpen: false,
    title: '',
    message: '',
    intent: null,
  },
}

type UiAction = ReturnType<typeof openConfirm> | ReturnType<typeof closeConfirm>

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

    default:
      return state
  }
}