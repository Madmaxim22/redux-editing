import {
  SET_FORM_FIELD,
  START_EDITING,
  CANCEL_EDITING,
  CLEAR_FORM,
  SET_VALIDATION_ERROR,
  DELETE_SERVICE,
  CLEAR_SERVICES,
} from './actions'
import type {
  setFormField,
  startEditing,
  cancelEditing,
  clearForm,
  setValidationError,
  deleteService,
  clearServices,
} from './actions'

type FormState = {
  name: string
  price: string
  editingId: string | null
  errors: {
    name?: string
    price?: string
  }
}

const initialState: FormState = {
  name: '',
  price: '',
  editingId: null,
  errors: {},
}

type FormAction =
  | ReturnType<typeof setFormField>
  | ReturnType<typeof startEditing>
  | ReturnType<typeof cancelEditing>
  | ReturnType<typeof clearForm>
  | ReturnType<typeof setValidationError>
  | ReturnType<typeof deleteService>
  | ReturnType<typeof clearServices>

export function formReducer(state = initialState, action: FormAction): FormState {
  switch (action.type) {
    case SET_FORM_FIELD: {
      const { field, value } = action.payload
      return {
        ...state,
        [field]: value,
        errors: {
          ...state.errors,
          [field]: undefined,
        },
      }
    }

    case START_EDITING: {
      const { service } = action.payload
      return {
        ...state,
        name: service.name,
        price: String(service.price),
        editingId: service.id,
        errors: {},
      }
    }

    case SET_VALIDATION_ERROR: {
      const { field, error } = action.payload
      return {
        ...state,
        errors: {
          ...state.errors,
          [field]: error,
        },
      }
    }

    case CANCEL_EDITING:
    case CLEAR_FORM:
    case CLEAR_SERVICES:
      return initialState

    case DELETE_SERVICE:
      // Если удалили услугу, которую редактировали — сбрасываем форму
      if (state.editingId === action.payload.id) {
        return initialState
      }
      return state

    default:
      return state
  }
}