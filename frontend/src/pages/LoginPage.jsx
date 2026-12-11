import { useState } from 'react';
import { login, registrar } from '../services/auth.service';
export default function LoginPage({ entrar, avisar }) {
  const [nuevo, setNuevo] = useState(false), [cargando, setCargando] = useState(false);
  const enviar = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    setCargando(true);
    try { if (nuevo) await registrar(d); entrar(await login({ email: d.email, password: d.password })); }
    catch (err) { avisar(err.message, true); }
    setCargando(false);
  };
  return (<form className="box col" onSubmit={enviar}>
    <h2>{nuevo ? 'Crear cuenta' : 'Iniciar sesión'}</h2>
    {nuevo && <input name="nombre" placeholder="Nombre" required />}
    <input name="email" type="email" placeholder="Correo" required />
    <input name="password" type="password" placeholder="Contraseña" required />
    <button className="p" disabled={cargando}>{cargando ? 'Cargando...' : nuevo ? 'Registrarme' : 'Entrar'}</button>
    <button type="button" onClick={() => setNuevo(!nuevo)}>{nuevo ? 'Ya tengo cuenta' : 'Crear cuenta'}</button>
  </form>);
}
