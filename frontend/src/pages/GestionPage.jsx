import useDatos from '../components/useDatos';
import * as api from '../services/recurso.service';
export default function GestionPage({ vista, admin, avisar }) {
  const rutas = { reservas: '/reservas', avisos: '/notificaciones', usuarios: '/usuarios', reportes: '/reservas/reporte' };
  const [data, recargar] = useDatos(() => api.listar(rutas[vista]), [], avisar);
  const [pagos, recargarPagos] = useDatos(() => api.listar('/pagos'), [], avisar);
  const hacer = async fn => { try { await fn(); avisar('Listo'); recargar(); recargarPagos(); } catch (e) { avisar(e.message, true); } };
  if (!data) return <p>Cargando...</p>;
  const filas = data;
  return (<>
    {!filas.length && <p>No hay datos para mostrar.</p>}
    {filas.map((r, i) => {
      const pago = (pagos || []).find(p => p.reserva_id === r.id && p.estado !== 'ANULADO');
      return (<div className="box" key={r.id ?? i}>
        {vista === 'reservas' && <>
          <b>{r.espacio}</b><br />{r.fecha}<br /><span className="hora">Hora: de {r.hora_inicio.slice(0, 5)} a {r.hora_fin.slice(0, 5)}</span><br />
          {r.estado}, S/ {r.total} {admin && `- ${r.usuario}`}<br /><small>{r.motivo}. Pago: {pago ? `${pago.metodo} ${pago.estado}` : 'sin registrar'}</small>
          {r.estado !== 'CANCELADA' && <p className="row">
            {admin && r.estado === 'PENDIENTE' && <button className="p" onClick={() => hacer(() => api.cambiarReserva(r.id, 'aprobar'))}>Aprobar</button>}
            {!pago && <select value="" onChange={e => hacer(() => api.pagar(r.id, e.target.value))}><option value="">Registrar pago</option>{['EFECTIVO', 'YAPE', 'PLIN', 'TARJETA'].map(m => <option key={m}>{m}</option>)}</select>}
            {admin && pago?.estado === 'PENDIENTE' && <button onClick={() => hacer(() => api.confirmarPago(pago.id))}>Confirmar pago</button>}
            <button onClick={() => hacer(() => api.cambiarReserva(r.id, 'cancelar'))}>Cancelar</button></p>}
        </>}
        {vista === 'avisos' && r.mensaje}
        {vista === 'usuarios' && <>{r.nombre} ({r.email}) {r.rol} <button onClick={() => hacer(() => api.cambiarRol(r.id, r.rol === 'ADMIN' ? 'CLIENTE' : 'ADMIN'))}>Cambiar rol</button></>}
        {vista === 'reportes' && <>{r.nombre}: {r.confirmadas} confirmadas, S/ {r.ingresos}</>}
      </div>);
    })}
  </>);
}
