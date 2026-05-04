import { useState } from 'react';
import { authApi } from '../../utils/api.js';
import { saveSession } from '../../utils/auth.js';
import { useAsync } from '../../hooks/useAsync.js';
import Alert from '../ui/Alert.jsx';
import Spinner from '../ui/Spinner.jsx';

export default function LoginForm({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const { run, loading, error, reset } = useAsync();

  function validate() {
    const e = {};
    if (!form.email.trim()) e.email = 'El correo es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Correo inválido';
    if (!form.password) e.password = 'La contraseña es requerida';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    reset();
    if (!validate()) return;

    const data = await run(() => authApi.signin({ email: form.email, password: form.password }));
    if (data) {
      saveSession(data);
      onLogin(data);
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

      <div>
        <label className="label" htmlFor="login-email">Correo electrónico</label>
        <input
          id="login-email"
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
        <label className="label" htmlFor="login-password">Contraseña</label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          className={`input ${errors.password ? 'input-error' : ''}`}
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange('password')}
          disabled={loading}
        />
        {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
      </div>

      <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
        {loading ? <Spinner size="sm" /> : null}
        {loading ? 'Iniciando sesión…' : 'Iniciar sesión'}
      </button>
    </form>
  );
}
