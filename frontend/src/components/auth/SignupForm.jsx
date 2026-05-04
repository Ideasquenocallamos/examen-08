import { useState } from 'react';
import { authApi } from '../../utils/api.js';
import { useAsync } from '../../hooks/useAsync.js';
import Alert from '../ui/Alert.jsx';
import Spinner from '../ui/Spinner.jsx';

export default function SignupForm({ onSuccess }) {
  const [form, setForm] = useState({ nombre: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  const { run, loading, error, reset } = useAsync();

  function validate() {
    const e = {};
    if (!form.nombre.trim()) e.nombre = 'El nombre es requerido';
    if (!form.email.trim()) e.email = 'El correo es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Correo inválido';
    if (!form.password) e.password = 'La contraseña es requerida';
    else if (form.password.length < 6) e.password = 'Mínimo 6 caracteres';
    if (form.password !== form.confirm) e.confirm = 'Las contraseñas no coinciden';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    reset();
    setSuccessMsg('');
    if (!validate()) return;

    const data = await run(() =>
      authApi.signup({ nombre: form.nombre, email: form.email, password: form.password })
    );
    if (data) {
      setSuccessMsg('¡Cuenta creada! Ahora puedes iniciar sesión.');
      setForm({ nombre: '', email: '', password: '', confirm: '' });
      setTimeout(onSuccess, 1800);
    }
  }

  function handleChange(field) {
    return (e) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Alert message={error} onClose={reset} />
      <Alert variant="success" message={successMsg} />

      <div>
        <label className="label" htmlFor="signup-nombre">Nombre completo</label>
        <input
          id="signup-nombre"
          type="text"
          autoComplete="name"
          className={`input ${errors.nombre ? 'input-error' : ''}`}
          placeholder="Juan García"
          value={form.nombre}
          onChange={handleChange('nombre')}
          disabled={loading}
        />
        {errors.nombre && <p className="mt-1 text-xs text-red-600">{errors.nombre}</p>}
      </div>

      <div>
        <label className="label" htmlFor="signup-email">Correo electrónico</label>
        <input
          id="signup-email"
          type="email"
          autoComplete="email"
          className={`input ${errors.email ? 'input-error' : ''}`}
          placeholder="usuario@ejemplo.com"
          value={form.email}
          onChange={handleChange('email')}
          disabled={loading}
        />
        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label className="label" htmlFor="signup-password">Contraseña</label>
        <input
          id="signup-password"
          type="password"
          autoComplete="new-password"
          className={`input ${errors.password ? 'input-error' : ''}`}
          placeholder="Mínimo 6 caracteres"
          value={form.password}
          onChange={handleChange('password')}
          disabled={loading}
        />
        {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
      </div>

      <div>
        <label className="label" htmlFor="signup-confirm">Confirmar contraseña</label>
        <input
          id="signup-confirm"
          type="password"
          autoComplete="new-password"
          className={`input ${errors.confirm ? 'input-error' : ''}`}
          placeholder="Repite tu contraseña"
          value={form.confirm}
          onChange={handleChange('confirm')}
          disabled={loading}
        />
        {errors.confirm && <p className="mt-1 text-xs text-red-600">{errors.confirm}</p>}
      </div>

      <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
        {loading ? <Spinner size="sm" /> : null}
        {loading ? 'Creando cuenta…' : 'Crear cuenta'}
      </button>
    </form>
  );
}
