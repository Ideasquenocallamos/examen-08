export default function AutorRow({ autor, onEdit, onDelete }) {
  const lastActivity = autor.ultima_actividad
    ? new Date(autor.ultima_actividad).toLocaleString('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : '—';

  const birthDate = autor.fecha_nacimiento
    ? new Date(autor.fecha_nacimiento + 'T00:00:00').toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3 text-gray-400 font-mono text-xs">{autor.id_autor}</td>
      <td className="px-4 py-3 font-medium text-gray-900">{autor.nombre_autor}</td>
      <td className="px-4 py-3">
        <span className="badge bg-blue-50 text-blue-700">{autor.pais_origen}</span>
      </td>
      <td className="px-4 py-3 text-gray-600">{birthDate}</td>
      <td className="px-4 py-3 text-gray-500 text-xs">{lastActivity}</td>
      <td className="px-4 py-3">
        <div className="flex justify-end gap-2">
          <button
            onClick={onEdit}
            className="btn-secondary text-xs px-2.5 py-1.5"
            title="Editar autor"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Editar
          </button>
          <button
            onClick={onDelete}
            className="btn-danger text-xs px-2.5 py-1.5"
            title="Eliminar autor"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  );
}
