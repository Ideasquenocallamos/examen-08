export default function LibroRow({ libro, onEdit, onDelete }) {
  const autorNombre = libro.autore?.nombre_autor || libro.autor?.nombre_autor || `ID ${libro.id_autor}`;

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3 text-gray-400 font-mono text-xs">{libro.id_libro}</td>
      <td className="px-4 py-3 font-medium text-gray-900 max-w-[200px] truncate" title={libro.titulo}>
        {libro.titulo}
      </td>
      <td className="px-4 py-3">
        <span className="badge bg-purple-50 text-purple-700">{autorNombre}</span>
      </td>
      <td className="px-4 py-3 text-gray-600">{libro.anio_publicacion}</td>
      <td className="px-4 py-3 text-gray-600 max-w-[140px] truncate" title={libro.derechos}>
        {libro.derechos}
      </td>
      <td className="px-4 py-3">
        {libro.portada ? (
          <a
            href={libro.portada}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-600 hover:underline text-xs"
          >
            Ver portada
          </a>
        ) : (
          <span className="text-gray-400 text-xs">—</span>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="flex justify-end gap-2">
          <button
            onClick={onEdit}
            className="btn-secondary text-xs px-2.5 py-1.5"
            title="Editar libro"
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
            title="Eliminar libro"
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
