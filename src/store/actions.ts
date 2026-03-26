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

export const SET_SORT = 'SET_SORT' as const

/**
 * Добавляет новую услугу в список.
 *
 * @param payload Данные новой услуги без id.
 * @returns Action для добавления услуги.
 */
export const addService = (payload: { name: string; price: number }) => ({
  type: ADD_SERVICE,
  payload,
})

/**
 * Обновляет существующую услугу по id.
 *
 * @param payload Идентификатор и новые поля услуги.
 * @returns Action для обновления услуги.
 */
export const updateService = (payload: { id: string; name: string; price: number }) => ({
  type: UPDATE_SERVICE,
  payload,
})

/**
 * Удаляет услугу по id.
 *
 * @param payload Идентификатор удаляемой услуги.
 * @returns Action для удаления услуги.
 */
export const deleteService = (payload: { id: string }) => ({
  type: DELETE_SERVICE,
  payload,
})

/**
 * Очищает весь список услуг.
 *
 * @returns Action для полной очистки списка.
 */
export const clearServices = () => ({
  type: CLEAR_SERVICES,
})

/**
 * Устанавливает значение поля формы.
 *
 * @param payload Имя поля и его значение.
 * @returns Action обновления поля формы.
 */
export const setFormField = (payload: { field: 'name' | 'price'; value: string }) => ({
  type: SET_FORM_FIELD,
  payload,
})

/**
 * Переводит форму в режим редактирования услуги.
 *
 * @param payload Услуга, которую нужно редактировать.
 * @returns Action запуска режима редактирования.
 */
export const startEditing = (payload: { service: Service }) => ({
  type: START_EDITING,
  payload,
})

/**
 * Отменяет режим редактирования.
 *
 * @returns Action отмены редактирования.
 */
export const cancelEditing = () => ({
  type: CANCEL_EDITING,
})

/**
 * Сбрасывает значения формы к начальному состоянию.
 *
 * @returns Action очистки формы.
 */
export const clearForm = () => ({
  type: CLEAR_FORM,
})

/**
 * Устанавливает текст ошибки валидации для поля формы.
 *
 * @param payload Поле и текст ошибки.
 * @returns Action обновления ошибки валидации.
 */
export const setValidationError = (payload: { field: 'name' | 'price'; error: string }) => ({
  type: SET_VALIDATION_ERROR,
  payload,
})

/**
 * Открывает модалку подтверждения с нужным сценарием.
 *
 * @param payload Заголовок, сообщение и intent подтверждения.
 * @returns Action открытия модального окна.
 */
export const openConfirm = (payload: { title: string; message: string; intent: ConfirmIntent }) => ({
  type: OPEN_CONFIRM,
  payload,
})

/**
 * Закрывает модалку подтверждения.
 *
 * @returns Action закрытия модального окна.
 */
export const closeConfirm = () => ({
  type: CLOSE_CONFIRM,
})

/**
 * Устанавливает параметры сортировки списка услуг.
 *
 * @param payload Поле сортировки и направление.
 * @returns Action обновления сортировки.
 */
export const setSort = (payload: { field: 'name' | 'price'; order: 'asc' | 'desc' }) => ({
  type: SET_SORT,
  payload,
})