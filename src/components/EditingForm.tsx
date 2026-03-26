import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store/types'
import {
  addService,
  updateService,
  setFormField,
  cancelEditing,
  clearForm,
  setValidationError,
} from '../store/actions'

export default function EditingForm() {  
  const form = useSelector((s: RootState) => s.form)
  const dispatch = useDispatch()

  const isEditing = form.editingId !== null

  const validate = (): boolean => {
    let isValid = true

    const trimmedName = form.name.trim()
    if (!trimmedName) {
      dispatch(setValidationError({ field: 'name', error: 'Введите название услуги' }))
      isValid = false
    } else if (trimmedName.length < 2) {
      dispatch(setValidationError({ field: 'name', error: 'Минимум 2 символа' }))
      isValid = false
    }

    const trimmedPrice = form.price.trim()
    if (!trimmedPrice) {
      dispatch(setValidationError({ field: 'price', error: 'Введите цену' }))
      isValid = false
    } else if (!/^\d+([.,]\d{1,2})?$/.test(trimmedPrice)) {
      dispatch(
        setValidationError({
          field: 'price',
          error: 'Цена должна быть числом (например 100 или 100.50)',
        })
      )
      isValid = false
    } else if (Number(trimmedPrice.replace(',', '.')) <= 0) {
      dispatch(setValidationError({ field: 'price', error: 'Цена должна быть больше 0' }))
      isValid = false
    }

    return isValid
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validate()) return
    
    const normalizedName = form.name.trim()
    const normalizedPrice = Number(form.price.trim().replace(',', '.'))
    
    if (form.editingId) {
      dispatch(
        updateService({
          id: form.editingId,
          name: normalizedName,
          price: normalizedPrice,
        })
      )
    } else {
      dispatch(
        addService({
          name: normalizedName,
          price: normalizedPrice,
        })
      )
    }

    dispatch(clearForm())
  }

  const handleCancel = () => {
    dispatch(cancelEditing())
  }

  return (
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <input 
            type="text" 
            placeholder="Название услуги" 
            value={form.name} 
            onChange={(e) => dispatch(setFormField({ field: 'name', value: e.target.value }))} 
          />
          {form.errors.name && <div className="error">{form.errors.name}</div>}
        </div>
        <div className="form-field">
          <input 
            type="text" 
            placeholder="Цена" 
            value={form.price} 
            onChange={(e) => dispatch(setFormField({ field: 'price', value: e.target.value }))} 
          />
          {form.errors.price && <div className="error">{form.errors.price}</div>}
        </div>
        <button type="submit">{isEditing ? 'Редактировать' : 'Добавить'}</button>
        <button type="button" onClick={handleCancel}>Отменить</button>
      </form>
  )
}