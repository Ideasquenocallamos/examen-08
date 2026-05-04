import Modal from './Modal.jsx';
import Spinner from './Spinner.jsx';

export default function ConfirmDialog({ open, onClose, onConfirm, loading, title, message }) {
  return (
    <Modal open={open} onClose={onClose} title={title || 'Confirmar acción'} size="sm">
      <p className="text-sm text-gray-600 mb-6">{message}</p>
      <div className="flex justify-end gap-3">
        <button className="btn-secondary" onClick={onClose} disabled={loading}>
          Cancelar
        </button>
        <button className="btn-danger" onClick={onConfirm} disabled={loading}>
          {loading ? <Spinner size="sm" /> : null}
          Eliminar
        </button>
      </div>
    </Modal>
  );
}
