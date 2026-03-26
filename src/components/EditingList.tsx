import { useDispatch, useSelector } from 'react-redux'
import { startEditing, openConfirm } from '../store/actions'
import { selectSortedServices } from '../store/selectors'
import type { RootState } from '../store/types'
import { setSort } from '../store/actions'

/**
 * Отображает список услуг с управлением сортировкой и действиями редактирования/удаления.
 *
 * @returns React-компонент списка услуг.
 */
export default function EditingList() {
  const dispatch = useDispatch()
  const items = useSelector(selectSortedServices)
  const sort = useSelector((state: RootState) => state.ui.sort)

  return (
    <div>
      <h2>Список услуг</h2>
      {items.length > 0 && (
        <div className="sort-controls">
        <select
          value={sort.field}
          onChange={(e) =>
            dispatch(
              setSort({
                field: e.target.value as 'name' | 'price',
                order: sort.order,
              })
            )
          }
        >
          <option value="name">По названию</option>
          <option value="price">По цене</option>
        </select>
        <button
          type="button"
          onClick={() =>
            dispatch(
              setSort({
                field: sort.field,
                order: sort.order === 'asc' ? 'desc' : 'asc',
              })
            )
          }
        >
          {sort.order === 'asc' ? 'По возрастанию' : 'По убыванию'}
        </button>
      </div>
      )}
      
      <ul>
        {items.map((service) => (
          <li key={service.id}>
            <span>{service.name}</span>
            <span>{service.price}</span>
            <button onClick={() => dispatch(startEditing({ service }))}>Редактировать</button>
            <button onClick={() => 
              dispatch(
                openConfirm({
                  title: 'Удалить услугу', 
                  message: 'Вы уверены, что хотите удалить услугу?', 
                  intent: { type: 'deleteOne', id: service.id } 
                })
              )
            }>Удалить</button>
          </li>
        ))}
        {items.length > 0 && (
          <button onClick={() => dispatch(openConfirm({
            title: 'Очистить список', 
            message: 'Вы уверены, что хотите очистить список?', 
            intent: { type: 'clearAll' } 
          }))}>Очистить</button>
        )}
      </ul>
    </div>
  )
}