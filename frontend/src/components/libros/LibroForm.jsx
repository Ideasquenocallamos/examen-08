import { useState, useEffect } from 'react';
import { librosApi } from '../../utils/api.js';
import { useAsync } from '../../hooks/useAsync.js';
import Modal from '../ui/Modal.jsx';
import Alert from '../ui/Alert.jsx';
import Spinner from '../ui/Spinner.jsx';

const EMPTY = { titulo: '', anio_publicacion: '', derechos: '', portada: '', id_autor: '' };

export default function LibroForm({ open, onClose, onSaved, initial, autores }) {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const { run, loading, error, reset } = useAsync();
  const isEdit = Boolean(initial);

  useEffect(() => {
    if (open) {
      reset();
      setErrors({});
      if (initial) {
        setForm({
          titulo:           initial.titulo           || '',
          anio_publicacion: String(initial.anio_publicacion || ''),
          derechos:         initial.derechos         || '',
          portada:          initial.portada          || '',
          id_autor:         String(initial.id_autor  || ''),
        });
      } else {
        setForm(EMPTY);
      }
    }
  }, [open, initial]);

  function validate() {
    const e = {};
    if (!form.titulo.trim())           e.titulo           = 'El título es requerido';
    if (!form.anio_publicacion)        e.anio_publicacion = 'El año es requerido';
    else if (
      isNaN(Number(form.anio_publicacion)) ||
      Number(form.anio_publicacion) < 1000 ||
      Number(form.anio_publicacion) > new Date().getFullYear() + 5
    ) e.anio_publicacion = 'Año inválido';
    if (!form.derechos.trim())         e.derechos         = 'Los derechos son requeridos';
    if (!form.id_autor)                e.id_autor         = 'Selecciona un autor';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    reset();
    if (!validate()) return;

    const payload = {
      titulo:           form.titulo.trim(),
      anio_publicacion: Number(form.anio_publicacion),
      derechos:         form.derechos.trim(),
      id_autor:         Number(form.id_autor),
      ...(form.portada.trim() ? { portada: form.portada.trim() } : {}),
    };

    const result = await run(() =>
      isEdit
        ? librosApi.update(initial.id_libro, payload)
        : librosApi.create(payload)
    );

    if (result !== null) {
      onSaved(isEdit ? 'Libro actualizado correctamente.' : 'Libro creado correctamente.');
    }
  }

  function handleChange(field) {
    return (e) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? 'Editar libro' : 'Nuevo libro'}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert message={error} onClose={reset} />

        <div>
          <label className="label" htmlFor="libro-titulo">Título *</label>
          <input
            id="libro-titulo"
            type="text"
            className={`input ${errors.titulo ? 'input-error' : ''}`}
            placeholder="Cien años de soledad"
            value={form.titulo}
            onChange={handleChange('titulo')}
            disabled={loading}
          />
          {errors.titulo && <p className="mt-1 text-xs text-red-600">{errors.titulo}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="libro-anio">Año de publicación *</label>
            <input
              id="libro-anio"
              type="number"
              min="1000"
              max={new Date().getFullYear() + 5}
              className={`input ${errors.anio_publicacion ? 'input-error' : ''}`}
              placeholder="1967"
              value={form.anio_publicacion}
              onChange={handleChange('anio_publicacion')}
              disabled={loading}
            />
            {errors.anio_publicacion && <p className="mt-1 text-xs text-red-600">{errors.anio_publicacion}</p>}
          </div>

          <div>
            <label className="label" htmlFor="libro-autor">Autor *</label>
            <select
              id="libro-autor"
              className={`input ${errors.id_autor ? 'input-error' : ''}`}
              value={form.id_autor}
              onChange={handleChange('id_autor')}
              disabled={loading}
            >
              <option value="">Seleccionar…</option>
              {autores.map((a) => (
                <option key={a.id_autor} value={a.id_autor}>
                  {a.nombre_autor}
                </option>
              ))}
            </select>
            {errors.id_autor && <p className="mt-1 text-xs text-red-600">{errors.id_autor}</p>}
          </div>
        </div>

        <div>
          <label className="label" htmlFor="libro-derechos">Derechos *</label>
          <input
            id="libro-derechos"
            type="text"
            className={`input ${errors.derechos ? 'input-error' : ''}`}
            placeholder="© Editorial Sudamericana, 1967"
            value={form.derechos}
            onChange={handleChange('derechos')}
            disabled={loading}
          />
          {errors.derechos && <p className="mt-1 text-xs text-red-600">{errors.derechos}</p>}
        </div>

        <div>
          <label className="label" htmlFor="libro-portada">
            URL de portada <span className="text-gray-400 font-normal">(opcional)</span>
          </label>
          <input
            id="libro-portada"
            type="url"
            className="input"
            placeholder="https://ejemplo.com/portada.jpg"
            value={form.portada}
            onChange={handleChange('portada')}
            disabled={loading}
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <Spinner size="sm" /> : null}
            {loading ? 'Guardando…' : isEdit ? 'Guardar cambios' : 'Crear libro'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
