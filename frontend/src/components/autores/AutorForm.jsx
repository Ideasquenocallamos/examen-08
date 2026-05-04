import { useState, useEffect } from 'react';
import { autoresApi } from '../../utils/api.js';
import { useAsync } from '../../hooks/useAsync.js';
import Modal from '../ui/Modal.jsx';
import Alert from '../ui/Alert.jsx';
import Spinner from '../ui/Spinner.jsx';

const EMPTY = { nombre_autor: '', pais_origen: '', fecha_nacimiento: '', ultima_actividad: '' };

export default function AutorForm({ open, onClose, onSaved, initial }) {
  const [form, setForm]   = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const { run, loading, error, reset } = useAsync();
  const isEdit = Boolean(initial);

  useEffect(() => {
    if (open) {
      reset();
      setErrors({});
      if (initial) {
        setForm({
          nombre_autor:      initial.nombre_autor      || '',
          pais_origen:       initial.pais_origen       || '',
          fecha_nacimiento:  initial.fecha_nacimiento  || '',
          ultima_actividad:  initial.ultima_actividad
            ? new Date(initial.ultima_actividad).toISOString().slice(0, 16)
            : '',
        });
      } else {
        setForm(EMPTY);
      }
    }
  }, [open, initial]);

  function validate() {
    const e = {};
    if (!form.nombre_autor.trim())     e.nombre_autor     = 'El nombre es requerido';
    if (!form.pais_origen.trim())      e.pais_origen      = 'El país es requerido';
    if (!form.fecha_nacimiento)        e.fecha_nacimiento = 'La fecha de nacimiento es requerida';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    reset();
    if (!validate()) return;

    const payload = {
      nombre_autor:     form.nombre_autor.trim(),
      pais_origen:      form.pais_origen.trim(),
      fecha_nacimiento: form.fecha_nacimiento,
      ...(form.ultima_actividad ? { ultima_actividad: form.ultima_actividad } : {}),
    };

    const result = await run(() =>
      isEdit
        ? autoresApi.update(initial.id_autor, payload)
        : autoresApi.create(payload)
    );

    if (result !== null) {
      onSaved(isEdit ? 'Autor actualizado correctamente.' : 'Autor creado correctamente.');
    }
  }

  function handleChange(field) {
    return (e) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? 'Editar autor' : 'Nuevo autor'}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert message={error} onClose={reset} />

        <div>
          <label className="label" htmlFor="autor-nombre">Nombre del autor *</label>
          <input
            id="autor-nombre"
            type="text"
            className={`input ${errors.nombre_autor ? 'input-error' : ''}`}
            placeholder="Gabriel García Márquez"
            value={form.nombre_autor}
            onChange={handleChange('nombre_autor')}
            disabled={loading}
          />
          {errors.nombre_autor && <p className="mt-1 text-xs text-red-600">{errors.nombre_autor}</p>}
        </div>

        <div>
          <label className="label" htmlFor="autor-pais">País de origen *</label>
          <input
            id="autor-pais"
            type="text"
            className={`input ${errors.pais_origen ? 'input-error' : ''}`}
            placeholder="Colombia"
            value={form.pais_origen}
            onChange={handleChange('pais_origen')}
            disabled={loading}
          />
          {errors.pais_origen && <p className="mt-1 text-xs text-red-600">{errors.pais_origen}</p>}
        </div>

        <div>
          <label className="label" htmlFor="autor-nacimiento">Fecha de nacimiento *</label>
          <input
            id="autor-nacimiento"
            type="date"
            className={`input ${errors.fecha_nacimiento ? 'input-error' : ''}`}
            value={form.fecha_nacimiento}
            onChange={handleChange('fecha_nacimiento')}
            disabled={loading}
          />
          {errors.fecha_nacimiento && <p className="mt-1 text-xs text-red-600">{errors.fecha_nacimiento}</p>}
        </div>

        <div>
          <label className="label" htmlFor="autor-actividad">
            Última actividad <span className="text-gray-400 font-normal">(opcional)</span>
          </label>
          <input
            id="autor-actividad"
            type="datetime-local"
            className="input"
            value={form.ultima_actividad}
            onChange={handleChange('ultima_actividad')}
            disabled={loading}
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <Spinner size="sm" /> : null}
            {loading ? 'Guardando…' : isEdit ? 'Guardar cambios' : 'Crear autor'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
