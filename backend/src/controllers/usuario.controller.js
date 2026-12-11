const service = require('../services/usuario.service');
const Usuario = require('../models/usuario.model');
exports.registrar = async (req, res) => res.status(201).json({ ok: true, id: await service.registrar(req.body) });
exports.login = async (req, res) => res.json({ ok: true, ...(await service.login(req.body)) });
exports.listar = async (req, res) => res.json({ ok: true, data: await Usuario.listar() });
exports.cambiarRol = async (req, res) => {
  await service.cambiarRol(+req.params.id, req.body?.rol, req.user.id);
  res.json({ ok: true, mensaje: 'Rol actualizado.' });
};
