const Pago = require('../models/pago.model');
const Reserva = require('../models/reserva.model');
const Aviso = require('../models/notificacion.model');
const fallo = require('../utils/error');
exports.crear = async (reservaId, metodo, user) => {
  if (!['EFECTIVO', 'YAPE', 'PLIN', 'TARJETA'].includes(metodo)) throw fallo(400, 'Método de pago no válido.');
  const r = await Reserva.buscar(reservaId);
  if (!r) throw fallo(404, 'La reserva no existe.');
  if (user.rol !== 'ADMIN' && r.usuario_id !== user.id) throw fallo(403, 'Esa reserva no es tuya.');
  if (r.estado === 'CANCELADA') throw fallo(409, 'La reserva está cancelada.');
  const id = await Pago.crearSiNoHay(r, metodo);
  if (!id) throw fallo(409, 'Esa reserva ya tiene un pago.');
  return { id, importe: r.total, metodo, estado: 'PENDIENTE' };
};
exports.confirmar = async id => {
  const p = await Pago.buscar(id);
  if (!p) throw fallo(404, 'El pago no existe.');
  if (p.estado !== 'PENDIENTE') throw fallo(409, `El pago está ${p.estado}.`);
  await Pago.confirmar(id);
  await Aviso.crear(p.usuario_id, `Se confirmó el pago de tu reserva R-${p.reserva_id}.`);
};
