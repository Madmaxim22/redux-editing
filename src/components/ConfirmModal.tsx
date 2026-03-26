import { useDispatch, useSelector } from 'react-redux'
import { closeConfirm, deleteService, clearServices } from '../store/actions'
import type { RootState } from '../store/types'

export default function ConfirmModal() {
  const dispatch = useDispatch()
  const confirm = useSelector((state: RootState) => state.ui.confirm)

  if (!confirm.isOpen) return null

  const handleCancel = () => {
    dispatch(closeConfirm())
  }

  const handleConfirm = () => {
    if (confirm.intent?.type === 'deleteOne') {
      dispatch(deleteService({ id: confirm.intent.id }))
    }

    if (confirm.intent?.type === 'clearAll') {
      dispatch(clearServices())
    }

    dispatch(closeConfirm())
  }

  return (
    <div className="modal-backdrop" onClick={handleCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{confirm.title}</h3>
        <p>{confirm.message}</p>

        <div className="modal-actions">
          <button type="button" onClick={handleConfirm}>
            Подтвердить
          </button>
          <button type="button" onClick={handleCancel}>
            Отмена
          </button>
        </div>
      </div>
    </div>
  )
}