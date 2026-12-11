const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
export const urlArchivo = ruta => API.replace(/\/api$/, '') + ruta;
export const apiClient = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    ...(!(options.body instanceof FormData) && { 'Content-Type': 'application/json' }),
    ...(token && { Authorization: `Bearer ${token}` })
  };
  let res;
  try { res = await fetch(API + endpoint, { ...options, headers }); }
  catch { throw new Error('Error de red o CORS. Revisa que el backend esté prendido.'); }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) { localStorage.clear(); window.location.href = '/'; }
  if (!res.ok) throw new Error(`${res.status}: ${data.mensaje || 'Error'}`);
  return data;
};
