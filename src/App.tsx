import './App.css'
import EditingForm from './components/EditingForm'
import EditingList from './components/EditingList'
import ConfirmModal from './components/ConfirmModal'

/**
 * Корневой компонент приложения.
 *
 * @returns Разметка основного интерфейса.
 */
function App() {
  return (
    <>
      <EditingForm />
      <EditingList />
      <ConfirmModal />
    </>
  )
}

export default App
