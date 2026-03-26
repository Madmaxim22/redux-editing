import type { Service, ConfirmIntent } from './types'

export const ADD_SERVICE = 'ADD_SERVICE' as const
export const UPDATE_SERVICE = 'UPDATE_SERVICE' as const
export const DELETE_SERVICE = 'DELETE_SERVICE' as const
export const CLEAR_SERVICES = 'CLEAR_SERVICES' as const

export const SET_FORM_FIELD = 'SET_FORM_FIELD' as const
export const START_EDITING = 'START_EDITING' as const
export const CANCEL_EDITING = 'CANCEL_EDITING' as const
export const CLEAR_FORM = 'CLEAR_FORM' as const
export const SET_VALIDATION_ERROR = 'SET_VALIDATION_ERROR' as const

export const OPEN_CONFIRM = 'OPEN_CONFIRM' as const
export const CLOSE_CONFIRM = 'CLOSE_CONFIRM' as const

export const addService = (payload: { name: string; price: number }) => ({
   type: ADD_SERVICE, 
   payload 
  })
export const updateService = (payload: { id: string; name: string; price: number }) => ({
   type: UPDATE_SERVICE, 
   payload 
  })
export const deleteService = (payload: { id: string }) => ({
   type: DELETE_SERVICE, 
   payload 
  })
export const clearServices = () => ({
   type: CLEAR_SERVICES 
  })

export const setFormField = (payload: { field: 'name' | 'price'; value: string }) => ({
   type: SET_FORM_FIELD, 
   payload 
  })
export const startEditing = (payload: { service: Service }) => ({
   type: START_EDITING, 
   payload 
  })
export const cancelEditing = () => ({
   type: CANCEL_EDITING 
  })
export const clearForm = () => ({
   type: CLEAR_FORM 
  })
export const setValidationError = (payload: { field: 'name' | 'price'; error: string }) => ({
   type: SET_VALIDATION_ERROR, 
   payload 
  })
  
export const openConfirm = (payload: { title: string; message: string; intent: ConfirmIntent }) => ({
   type: OPEN_CONFIRM, 
   payload 
  })
export const closeConfirm = () => ({
   type: CLOSE_CONFIRM 
  })