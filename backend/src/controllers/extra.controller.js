// servicios y notificaciones
const Servicio = require('../models/servicio.model');
const Aviso = require('../models/notificacion.model');
const fallo = require('../utils/error');
exports.servicios = async (req, res) => res.json({ ok: true, data: await Servicio.listar() });
exports.crearServicio = async (req, res) => {
  const nombre = String(req.body?.nombre || '').trim();
  if (!nombre || nombre.length > 80) throw fallo(400, 'Escribe el nombre del servicio.');
  res.status(201).json({ ok: true, id: await Servicio.crear(nombre) });
};
exports.asignarServicios = async (req, res) => {
  const ids = req.body?.servicios;
  if (!Array.isArray(ids) || !ids.every(Number.isInteger)) throw fallo(400, 'Envía servicios como lista de ids.');
  await Servicio.asignar(+req.params.id, [...new Set(ids)]);
  res.json({ ok: true });
};
exports.notificaciones = async (req, res) => res.json({ ok: true, data: await Aviso.listar(req.user.id) });
exports.leida = async (req, res) => {
  if (!(await Aviso.leida(+req.params.id, req.user.id))) throw fallo(404, 'La notificación no existe.');
  res.json({ ok: true });
};
