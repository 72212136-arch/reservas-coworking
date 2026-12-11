import { useState } from 'react';
import LoginPage from './pages/LoginPage.jsx';
import CatalogoPage from './pages/CatalogoPage.jsx';
import GestionPage from './pages/GestionPage.jsx';
import CalendarioPage from './pages/CalendarioPage.jsx';
import { usuarioActual, logout } from './services/auth.service';
export default function App() {
  const [user, setUser] = useState(usuarioActual), [vista, setVista] = useState('espacios'), [msg, setMsg] = useState(null);
  const avisar = (texto, error) => { setMsg({ texto, error }); setTimeout(() => setMsg(null), 5000); };
  const admin = user?.rol === 'ADMIN';
  const menu = ['espacios', 'reservas', 'calendario', 'avisos', ...(admin ? ['usuarios', 'reportes'] : [])];
  return (<>
    <header><h1>Reservas Coworking</h1>{user && <>
      {menu.map(m => <button key={m} className={m === vista ? 'p' : ''} onClick={() => setVista(m)}>{m}</button>)}
      <button onClick={() => { logout(); setUser(null); setVista('espacios'); }}>salir</button></>}</header>
    <main>{!user ? <LoginPage entrar={setUser} avisar={avisar} />
      : vista === 'espacios' ? <CatalogoPage admin={admin} avisar={avisar} />
      : vista === 'calendario' ? <CalendarioPage avisar={avisar} />
      : <GestionPage key={vista} vista={vista} admin={admin} avisar={avisar} />}</main>
    {msg && <div role="alert" className={msg.error ? 'alerta err' : 'alerta'}>{msg.texto}</div>}
  </>);
}
