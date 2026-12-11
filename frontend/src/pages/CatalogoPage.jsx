import { useState } from 'react';
import useDatos from '../components/useDatos';
import { urlArchivo } from '../services/apiClient';
import * as api from '../services/recurso.service';
export default function CatalogoPage({ admin, avisar }) {
  const [f, setF] = useState({ page: 1, limit: 4, search: '', capacidad: 0 });
  const [sel, setSel] = useState(null), [edit, setEdit] = useState(null), [fecha, setFecha] = useState('');
  const [res, recargar] = useDatos(() => api.listarEspacios(f), [f], avisar);
  const [ocupadas, recargarOc] = useDatos(() => api.listar(`/reservas/ocupadas?desde=${new Date().toLocaleDateString('en-CA')}`), [], avisar);
  const hacer = async (fn, ok) => {
    try { await fn(); avisar(ok); setSel(null); setEdit(null); recargar(); recargarOc(); }
    catch (e) { avisar(e.message, true); }
  };
  const datos = e => { e.preventDefault(); return new FormData(e.target); };
  if (!res) return <p>Cargando...</p>;
  if (edit) return (<form className="box col" onSubmit={e => { const fd = datos(e); if (!fd.get('foto').size) fd.delete('foto'); hacer(() => api.guardarEspacio(edit.id, fd), 'Espacio guardado'); }}>
    <h2>{edit.id ? 'Editar' : 'Nuevo'} espacio</h2>
    {[['nombre', 'Nombre'], ['descripcion', 'Descripción'], ['ubicacion', 'Ubicación'], ['capacidad', 'Capacidad'], ['tarifa_hora', 'Precio por hora']].map(([n, t]) =>
      <input key={n} name={n} placeholder={t} defaultValue={edit[n] ?? ''} />)}
    <input name="foto" type="file" accept="image/png,image/jpeg" />
    <button className="p">Guardar</button><button type="button" onClick={() => setEdit(null)}>Volver</button>
  </form>);
  if (sel) return (<form className="box col" onSubmit={e => { const d = Object.fromEntries(datos(e)); hacer(() => api.reservar({ ...d, espacio_id: sel.id }), 'Reserva registrada, falta aprobación'); }}>
    <h2>{sel.nombre}</h2>
    <input name="fecha" type="date" required onChange={e => setFecha(e.target.value)} />
    <small><b>Ya reservado:</b> {(ocupadas || []).filter(o => o.espacio_id === sel.id && (!fecha || o.fecha === fecha)).map(o => <div key={o.fecha + o.hora_inicio}>{o.fecha}, de {o.hora_inicio.slice(0, 5)} a {o.hora_fin.slice(0, 5)}</div>)}</small>
    <input name="hora_inicio" type="time" required /><input name="hora_fin" type="time" required />
    <input name="motivo" placeholder="Motivo" maxLength="200" required />
    <button className="p">Confirmar reserva</button><button type="button" onClick={() => setSel(null)}>Volver</button>
  </form>);
  const filtrar = cambio => setF({ ...f, page: 1, ...cambio });
  return (<>
    <div className="row">
      <input placeholder="Buscar sala" onChange={e => filtrar({ search: e.target.value })} />
      <select value={f.capacidad} onChange={e => filtrar({ capacidad: e.target.value })}>
        {[0, 4, 8, 14, 20, 60].map(n => <option key={n} value={n}>{n ? `Desde ${n} personas` : 'Toda capacidad'}</option>)}
      </select>
      {admin && <button className="p" onClick={() => setEdit({})}>Nuevo espacio</button>}
    </div>
    <div className="grid">{res.data.map(e => <div className="box" key={e.id}>
      {e.foto_url ? <img className="foto" src={urlArchivo(e.foto_url)} alt={e.nombre} /> : <div className="foto" />}
      <h3>{e.nombre}</h3><p>{e.ubicacion}<br />{e.capacidad} personas, S/ {e.tarifa_hora} por hora<br /><small>{e.servicios}</small></p>
      {admin ? <><button onClick={() => setEdit(e)}>Editar</button> <button onClick={() => hacer(() => api.eliminarEspacio(e.id), 'Espacio eliminado')}>Eliminar</button></>
        : <button className="p" onClick={() => { setFecha(''); setSel(e); }}>Reservar</button>}
    </div>)}</div>
    <div className="row"><button disabled={f.page === 1} onClick={() => setF({ ...f, page: f.page - 1 })}>Anterior</button>
      Página {f.page}<button disabled={f.page * f.limit >= res.total} onClick={() => setF({ ...f, page: f.page + 1 })}>Siguiente</button></div>
  </>);
}
