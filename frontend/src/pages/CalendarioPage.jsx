import { useState } from 'react';
import useDatos from '../components/useDatos';
import * as api from '../services/recurso.service';

const PRIMERA_HORA = 7, ULTIMA_HORA = 22; // horario que se muestra: 07:00 a 22:00
const horas = Array.from({ length: ULTIMA_HORA - PRIMERA_HORA }, (_, i) => PRIMERA_HORA + i);
const minutos = hhmm => +hhmm.slice(0, 2) * 60 + +hhmm.slice(3, 5);
const hh = n => String(n).padStart(2, '0') + ':00';

export default function CalendarioPage({ avisar }) {
  const [dia, setDia] = useState(new Date().toLocaleDateString('en-CA'));
  const [espacios] = useDatos(() => api.listarEspacios({ page: 1, limit: 50 }), [], avisar);
  const [ocupadas] = useDatos(() => api.listar(`/reservas/ocupadas?desde=${dia}`), [dia], avisar);
  if (!espacios || !ocupadas) return <p>Cargando...</p>;

  const delDia = ocupadas.filter(o => o.fecha === dia);
  const hayCruce = (reservas, hora) => reservas.some(o => minutos(o.hora_inicio) < (hora + 1) * 60 && minutos(o.hora_fin) > hora * 60);

  return (<>
    <div className="row">
      <label>Día: <input type="date" value={dia} onChange={e => e.target.value && setDia(e.target.value)} /></label>
      <span className="leyenda"><i className="celda libre" /> Libre</span>
      <span className="leyenda"><i className="celda ocupada" /> Ocupado</span>
    </div>
    {!espacios.data.length && <p>No hay espacios creados.</p>}
    {espacios.data.map(e => {
      const reservas = delDia.filter(o => o.espacio_id === e.id);
      return (<div className="box" key={e.id}>
        <b>{e.nombre}</b>
        <div className="franja" role="img" aria-label={`Horas de ${e.nombre}`}>
          {horas.map(h => {
            const ocupada = hayCruce(reservas, h);
            return <div key={h} className={ocupada ? 'celda ocupada' : 'celda libre'} title={`${hh(h)} - ${ocupada ? 'Ocupado' : 'Libre'}`}>
              <small>{h}</small>
            </div>;
          })}
        </div>
        {reservas.length === 0
          ? <p className="ok">Libre todo el día ({hh(PRIMERA_HORA)} a {hh(ULTIMA_HORA)})</p>
          : <ul className="horas">{reservas.map((o, i) => <li key={i}>
              <b>Ocupado de {o.hora_inicio.slice(0, 5)} a {o.hora_fin.slice(0, 5)}</b> ({o.estado === 'CONFIRMADA' ? 'confirmada' : 'pendiente de aprobación'})
            </li>)}</ul>}
      </div>);
    })}
  </>);
}
