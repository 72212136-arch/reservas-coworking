const Espacio = require('../models/espacio.model');
const fallo = require('../utils/error');
const datos = req => ({
  nombre: req.body.nombre.trim(), ubicacion: req.body.ubicacion.trim(),
  capacidad: +req.body.capacidad, tarifa_hora: +req.body.tarifa_hora,
  ...(req.body.descripcion !== undefined && { descripcion: req.body.descripcion }),
  ...(req.file && { foto_url: `/uploads/${req.file.filename}` })
});
exports.listar = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 4));
  const r = await Espacio.listar({ search: req.query.search || '', capacidad: +req.query.capacidad || 0, limit, offset: (page - 1) * limit });
  res.json({ ok: true, page, limit, ...r });
};
exports.crear = async (req, res) => res.status(201).json({ ok: true, id: await Espacio.crear(datos(req)) });
exports.actualizar = async (req, res) => {
  if (!(await Espacio.actualizar(+req.params.id, datos(req)))) throw fallo(404, 'El espacio no existe.');
  res.json({ ok: true });
};
exports.eliminar = async (req, res) => {
  if (!(await Espacio.eliminar(+req.params.id))) throw fallo(404, 'El espacio no existe.');
  res.json({ ok: true });
};
