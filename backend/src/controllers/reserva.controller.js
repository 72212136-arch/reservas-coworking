const service = require('../services/reserva.service');
const Reserva = require('../models/reserva.model');
exports.listar = async (req, res) =>
  res.json({ ok: true, data: await Reserva.listar(req.user.rol === 'ADMIN' ? null : req.user.id) });
exports.ocupadas = async (req, res) => res.json({ ok: true, data: await Reserva.ocupadas(req.query.desde || '2000-01-01') });
exports.reporte = async (req, res) => res.json({ ok: true, data: await Reserva.reporte() });
exports.crear = async (req, res) => res.status(201).json({ ok: true, data: await service.crear(req.user.id, req.body) });
exports.estado = estado => async (req, res) => {
  await service.cambiarEstado(+req.params.id, estado, req.user);
  res.json({ ok: true, estado });
};
