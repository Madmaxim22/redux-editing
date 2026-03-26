import { useDispatch, useSelector } from 'react-redux'
import { deleteService, startEditing, clearServices } from '../store/actions'
import type { RootState } from '../store/types'

export default function EditingList() {
  const dispatch = useDispatch()
  const items = useSelector((state: RootState) => state.services.items)

  return (
    <ul>
      {items.map((service) => (
        <li key={service.id}>
          <span>{service.name}</span>
          <span>{service.price}</span>
          <button onClick={() => dispatch(startEditing({ service }))}>Редактировать</button>
          <button onClick={() => dispatch(deleteService({ id: service.id }))}>Удалить</button>
        </li>
      ))}
      {items.length > 0 && (
        <button onClick={() => dispatch(clearServices())}>Очистить</button>
      )}
    </ul>
  )
}