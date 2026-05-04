import { useState, useEffect, useCallback } from 'react';
import { autoresApi } from '../../utils/api.js';
import { useAsync } from '../../hooks/useAsync.js';
import Alert from '../ui/Alert.jsx';
import Spinner from '../ui/Spinner.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import AutorForm from './AutorForm.jsx';
import AutorRow from './AutorRow.jsx';

export default function AutoresPage() {
  const [autores, setAutores]         = useState([]);
  const [editTarget, setEditTarget]   = useState(null);   // autor object | null
  const [showForm, setShowForm]       = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null); // autor object | null
  const [successMsg, setSuccessMsg]   = useState('');

  const { run: runLoad, loading: loadingList, error: listError, reset: resetList } = useAsync();
  const { run: runDelete, loading: deleting } = useAsync();

  const loadAutores = useCallback(async () => {
    const data = await runLoad(() => autoresApi.list());
    if (data) setAutores(data);
  }, [runLoad]);

  useEffect(() => { loadAutores(); }, [loadAutores]);

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  }

  function openCreate() { setEditTarget(null); setShowForm(true); }
  function openEdit(autor) { setEditTarget(autor); setShowForm(true); }
  function closeForm() { setShowForm(false); setEditTarget(null); }

  async function handleSaved(msg) {
    closeForm();
    flash(msg);
    await loadAutores();
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await runDelete(async () => {
      await autoresApi.remove(deleteTarget.id_autor);
      setDeleteTarget(null);
      flash(`Autor "${deleteTarget.nombre_autor}" eliminado.`);
      await loadAutores();
    });
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Autores</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {autores.length} {autores.length === 1 ? 'autor registrado' : 'autores registrados'}
          </p>
        </div>
        <button className="btn-primary" onClick={openCreate}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo autor
        </button>
      </div>

      <Alert message={successMsg} variant="success" onClose={() => setSuccessMsg('')} />
      <Alert message={listError} onClose={resetList} />

      {/* Table */}
      <div className="card overflow-hidden">
        {loadingList ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : autores.length === 0 ? (
          <EmptyState
            icon="✍️"
            title="Sin autores"
            description="Aún no hay autores registrados. Crea el primero."
            action={
              <button className="btn-primary" onClick={openCreate}>
                Agregar autor
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Nombre</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">País</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Nacimiento</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Última actividad</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-600 uppercase tracking-wide text-xs">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {autores.map((autor) => (
                  <AutorRow
                    key={autor.id_autor}
                    autor={autor}
                    onEdit={() => openEdit(autor)}
                    onDelete={() => setDeleteTarget(autor)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit modal */}
      <AutorForm
        open={showForm}
        onClose={closeForm}
        onSaved={handleSaved}
        initial={editTarget}
      />

      {/* Delete confirm */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Eliminar autor"
        message={`¿Estás seguro de que deseas eliminar a "${deleteTarget?.nombre_autor}"? Esta acción no se puede deshacer.`}
      />
    </div>
  );
}
