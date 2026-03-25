import './App.css'
import { useState } from 'react'
import EditingForm from './components/EditingForm'
import EditingList from './components/EditingList'

export interface Editing {
  id: string
  name: string
  price: string
}

function App() {

  const [editingList, setEditingList] = useState<Editing[]>([])
  const [editingToEdit, setEditingToEdit] = useState<Editing | null>(null)

  const addEditing = (newEditing: Editing) => {
    setEditingList([...editingList, newEditing])
  }

  const editEditing = (editing: Editing) => {
    setEditingToEdit(editing)
  }

  const deleteEditing = (id: string) => {
    setEditingList(editingList.filter((editing) => editing.id !== id))
    setEditingToEdit(null)
  }

  const changeEditing = (editing: Editing) => {
    setEditingList(editingList.map((e) => e.id === editing.id ? editing : e))
  }

  return (
    <>
      <EditingForm addEditing={addEditing} changeEditing={changeEditing} editingToEdit={editingToEdit} />
      <EditingList editingList={editingList} onEdit={editEditing} onDelete={deleteEditing} />
    </>
  )
}

export default App
