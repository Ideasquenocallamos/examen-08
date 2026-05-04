import { useState, useEffect } from 'react';
import { isAuthenticated, getUser, clearSession } from './utils/auth.js';
import AuthPage from './components/auth/AuthPage.jsx';
import Navbar from './components/layout/Navbar.jsx';
import TabNav from './components/layout/TabNav.jsx';
import AutoresPage from './components/autores/AutoresPage.jsx';
import LibrosPage from './components/libros/LibrosPage.jsx';

export default function App() {
  const [user, setUser]   = useState(() => (isAuthenticated() ? getUser() : null));
  const [tab, setTab]     = useState('autores');

  // Listen for forced logout (401/403 from API)
  useEffect(() => {
    const handler = () => setUser(null);
    window.addEventListener('auth:logout', handler);
    return () => window.removeEventListener('auth:logout', handler);
  }, []);

  function handleLogin(data) {
    setUser({ id: data.id, nombre: data.nombre, email: data.email });
  }

  function handleLogout() {
    clearSession();
    setUser(null);
  }

  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar user={user} onLogout={handleLogout} />
      <TabNav active={tab} onChange={setTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {tab === 'autores' && <AutoresPage />}
        {tab === 'libros'  && <LibrosPage />}
      </main>

      <footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-400">
        Biblioteca CRUD — {new Date().getFullYear()}
      </footer>
    </div>
  );
}
