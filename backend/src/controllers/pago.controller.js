const service = require('../services/pago.service');
const Pago = require('../models/pago.model');
exports.listar = async (req, res) =>
  res.json({ ok: true, data: await Pago.listar(req.user.rol === 'ADMIN' ? null : req.user.id) });
exports.crear = async (req, res) =>
  res.status(201).json({ ok: true, data: await service.crear(+req.params.id, req.body?.metodo, req.user) });
exports.confirmar = async (req, res) => {
  await service.confirmar(+req.params.id);
  res.json({ ok: true, estado: 'PAGADO' });
};
