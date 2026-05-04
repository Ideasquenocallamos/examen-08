import { clearSession } from '../../utils/auth.js';

export default function Navbar({ user, onLogout }) {
  function handleLogout() {
    clearSession();
    onLogout();
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="text-2xl">📚</span>
            <div>
              <span className="font-bold text-gray-900 text-lg leading-none">Biblioteca</span>
              <span className="hidden sm:block text-xs text-gray-400 leading-none mt-0.5">
                Gestión de libros y autores
              </span>
            </div>
          </div>

          {/* User info + logout */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium text-gray-900 leading-none">{user?.nombre}</span>
              <span className="text-xs text-gray-400 leading-none mt-0.5">{user?.email}</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
              {user?.nombre?.charAt(0)?.toUpperCase() || '?'}
            </div>
            <button
              onClick={handleLogout}
              className="btn-secondary text-xs px-3 py-1.5"
              title="Cerrar sesión"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
