import { apiClient } from './apiClient';
export const login = async datos => {
  const r = await apiClient('/auth/login', { method: 'POST', body: JSON.stringify(datos) });
  localStorage.setItem('token', r.token);
  localStorage.setItem('usuario', JSON.stringify(r.usuario));
  return r.usuario;
};
export const registrar = datos => apiClient('/auth/register', { method: 'POST', body: JSON.stringify(datos) });
export const logout = () => localStorage.clear();
export const usuarioActual = () => JSON.parse(localStorage.getItem('usuario'));
