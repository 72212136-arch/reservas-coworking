const Reserva = require('../models/reserva.model');
const Pago = require('../models/pago.model');
const Aviso = require('../models/notificacion.model');
const fallo = require('../utils/error');
const minutos = h => +h.slice(0, 2) * 60 + +h.slice(3, 5);
exports.crear = async (usuario_id, { espacio_id, fecha, hora_inicio, hora_fin, motivo }) => {
  const r = await Reserva.crearSiLibre(
    { usuario_id, espacio_id: +espacio_id, fecha, hora_inicio, hora_fin, motivo: motivo.trim() },
    tarifa => +((minutos(hora_fin) - minutos(hora_inicio)) / 60 * tarifa).toFixed(2));
  if (!r.espacio) throw fallo(404, 'El espacio no existe.');
  if (!r.id) throw fallo(409, 'Cruce de horario: la sala no está libre en esas horas.');
  await Aviso.crear(usuario_id, `Reserva R-${r.id} registrada para el ${fecha}. Falta aprobación.`);
  return { id: r.id, total: r.total, estado: 'PENDIENTE' };
};
exports.cambiarEstado = async (id, estado, user) => {
  const r = await Reserva.buscar(id);
  if (!r) throw fallo(404, 'La reserva no existe.');
  if (user.rol !== 'ADMIN' && r.usuario_id !== user.id) throw fallo(403, 'Esa reserva no es tuya.');
  if (r.estado === 'CANCELADA' || r.estado === estado) throw fallo(409, `La reserva ya está ${r.estado}.`);
  await Reserva.cambiarEstado(id, estado);
  if (estado === 'CANCELADA') await Pago.anular(id);
  await Aviso.crear(r.usuario_id, `Tu reserva R-${id} está ${estado}.`);
};
