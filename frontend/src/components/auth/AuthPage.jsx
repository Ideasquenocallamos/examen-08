import { useState } from 'react';
import LoginForm from './LoginForm.jsx';
import SignupForm from './SignupForm.jsx';

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-4">
            <span className="text-3xl">📚</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Biblioteca</h1>
          <p className="text-brand-200 mt-1 text-sm">Gestión de libros y autores</p>
        </div>

        {/* Card */}
        <div className="card shadow-2xl">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-3.5 text-sm font-medium transition-colors ${
                mode === 'login'
                  ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50/50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-3.5 text-sm font-medium transition-colors ${
                mode === 'signup'
                  ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50/50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Registrarse
            </button>
          </div>

          <div className="p-6">
            {mode === 'login' ? (
              <LoginForm onLogin={onLogin} onSwitchToSignup={() => setMode('signup')} />
            ) : (
              <SignupForm onSuccess={() => setMode('login')} onSwitchToLogin={() => setMode('login')} />
            )}
          </div>
        </div>

        <p className="text-center text-brand-200 text-xs mt-6">
          © {new Date().getFullYear()} Biblioteca CRUD — Todos los derechos reservados
        </p>
      </div>
    </div>
  );
}
