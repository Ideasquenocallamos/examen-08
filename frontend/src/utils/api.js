const BASE_URL = import.meta.env.VITE_API_URL || '';

function getToken() {
  return localStorage.getItem('accessToken');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'x-access-token': token } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (res.status === 401 || res.status === 403) {
    // Token expired or invalid — clear session
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('auth:logout'));
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message = data?.message || `Error ${res.status}`;
    throw new Error(message);
  }

  return data;
}

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  signup: (body) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  signin: (body) => request('/api/auth/signin', { method: 'POST', body: JSON.stringify(body) }),
};

// ── Autores ───────────────────────────────────────────────────────────────────
export const autoresApi = {
  list:   ()       => request('/api/autores'),
  get:    (id)     => request(`/api/autores/${id}`),
  create: (body)   => request('/api/autores', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => request(`/api/autores/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  remove: (id)     => request(`/api/autores/${id}`, { method: 'DELETE' }),
};

// ── Libros ────────────────────────────────────────────────────────────────────
export const librosApi = {
  list:   ()       => request('/api/libros'),
  get:    (id)     => request(`/api/libros/${id}`),
  create: (body)   => request('/api/libros', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => request(`/api/libros/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  remove: (id)     => request(`/api/libros/${id}`, { method: 'DELETE' }),
};
