import { useState, useEffect, useCallback } from 'react';
import { librosApi, autoresApi } from '../../utils/api.js';
import { useAsync } from '../../hooks/useAsync.js';
import Alert from '../ui/Alert.jsx';
import Spinner from '../ui/Spinner.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import LibroForm from './LibroForm.jsx';
import LibroRow from './LibroRow.jsx';

export default function LibrosPage() {
  const [libros, setLibros]           = useState([]);
  const [autores, setAutores]         = useState([]);
  const [editTarget, setEditTarget]   = useState(null);
  const [showForm, setShowForm]       = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [successMsg, setSuccessMsg]   = useState('');

  const { run: runLoad, loading: loadingList, error: listError, reset: resetList } = useAsync();
  const { run: runDelete, loading: deleting } = useAsync();

  const loadData = useCallback(async () => {
    const [librosData, autoresData] = await Promise.all([
      runLoad(() => librosApi.list()),
      runLoad(() => autoresApi.list()),
    ]);
    if (librosData)  setLibros(librosData);
    if (autoresData) setAutores(autoresData);
  }, [runLoad]);

  useEffect(() => { loadData(); }, [loadData]);

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  }

  function openCreate() { setEditTarget(null); setShowForm(true); }
  function openEdit(libro) { setEditTarget(libro); setShowForm(true); }
  function closeForm() { setShowForm(false); setEditTarget(null); }

  async function handleSaved(msg) {
    closeForm();
    flash(msg);
    const data = await runLoad(() => librosApi.list());
    if (data) setLibros(data);
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await runDelete(async () => {
      await librosApi.remove(deleteTarget.id_libro);
      setDeleteTarget(null);
      flash(`Libro "${deleteTarget.titulo}" eliminado.`);
      const data = await runLoad(() => librosApi.list());
      if (data) setLibros(data);
    });
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Libros</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {libros.length} {libros.length === 1 ? 'libro registrado' : 'libros registrados'}
          </p>
        </div>
        <button className="btn-primary" onClick={openCreate}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo libro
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
        ) : libros.length === 0 ? (
          <EmptyState
            icon="📖"
            title="Sin libros"
            description="Aún no hay libros registrados. Crea el primero."
            action={
              <button className="btn-primary" onClick={openCreate}>
                Agregar libro
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Título</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Autor</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Año</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Derechos</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs">Portada</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-600 uppercase tracking-wide text-xs">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {libros.map((libro) => (
                  <LibroRow
                    key={libro.id_libro}
                    libro={libro}
                    onEdit={() => openEdit(libro)}
                    onDelete={() => setDeleteTarget(libro)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit modal */}
      <LibroForm
        open={showForm}
        onClose={closeForm}
        onSaved={handleSaved}
        initial={editTarget}
        autores={autores}
      />

      {/* Delete confirm */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Eliminar libro"
        message={`¿Estás seguro de que deseas eliminar "${deleteTarget?.titulo}"? Esta acción no se puede deshacer.`}
      />
    </div>
  );
}
