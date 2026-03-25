import { useState, useEffect } from 'react'
import { nanoid } from 'nanoid'
import type { Editing } from '../App'

interface EditingFormProps {
  addEditing: (editing: Editing) => void
  changeEditing: (editing: Editing) => void
  editingToEdit: Editing | null
}

type FormErrors = {
  name: string
  price: string
}

export default function EditingForm({ addEditing, changeEditing, editingToEdit }: EditingFormProps) {  

  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({ name: '', price: '' })

  useEffect(() => {
    if (editingToEdit) {
      setName(editingToEdit.name)
      setPrice(editingToEdit.price)
      setIsEditing(true)
    } else {
      setIsEditing(false)
      setName('')
      setPrice('')
    }
    setErrors({ name: '', price: '' })
  }, [editingToEdit])

  const validate = (): boolean => {
    const newErrors: FormErrors = { name: '', price: '' }
    const trimmedName = name.trim()
    if (!trimmedName) {
      newErrors.name = 'Введите название услуги'
    } else if (trimmedName.length < 2) {
      newErrors.name = 'Минимум 2 символа'
    }
    const trimmedPrice = price.trim()
    if (!trimmedPrice) {
      newErrors.price = 'Введите цену'
    } else if (!/^\d+([.,]\d{1,2})?$/.test(trimmedPrice)) {
      newErrors.price = 'Цена должна быть числом (например 100 или 100.50)'
    } else if (Number(trimmedPrice.replace(',', '.')) <= 0) {
      newErrors.price = 'Цена должна быть больше 0'
    }
    setErrors(newErrors)
    return !newErrors.name && !newErrors.price
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validate()) return


    const normalizedPrice = price.trim().replace(',', '.')
    const normalizedName = name.trim()

    if (isEditing && editingToEdit) {
      changeEditing({ id: editingToEdit.id, name: normalizedName, price: normalizedPrice }) 
    } else {
      addEditing({ id: nanoid(), name: normalizedName, price: normalizedPrice })
    }
    setIsEditing(false)
    setName('')
    setPrice('')  
    setErrors({ name: '', price: '' })
  }

  const handleCancel = () => {
    setIsEditing(false)
    setName('')
    setPrice('')
  }

  return (

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <input type="text" placeholder="Название услуги" value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>
        <div className="form-field">
          <input type="text" placeholder="Цена" value={price} onChange={(e) => setPrice(e.target.value)} />
          {errors.price && <div className="error">{errors.price}</div>}
        </div>
        <button type="submit">{isEditing ? 'Редактировать' : 'Добавить'}</button>
        <button type="button" onClick={handleCancel}>Отменить</button>
      </form>
  )
}