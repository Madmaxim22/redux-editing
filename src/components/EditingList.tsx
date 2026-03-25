import type { Editing } from '../App'

export default function EditingList({ editingList, onEdit, onDelete }: { editingList: Editing[], onEdit: (editing: Editing) => void, onDelete: (id: string) => void } ) {
  return (
    <ul>
      {editingList.map((editing) => (
        <li key={editing.id}>
          <span>{editing.name}</span>
          <span>{editing.price}</span>
          <button onClick={() => onEdit(editing)}>Редактировать</button>
          <button onClick={() => onDelete(editing.id)}>Удалить</button>
        </li>
      ))}
    </ul>
  )
}