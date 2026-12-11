const fallo = require('../utils/error');
const email = v => /^\S+@\S+\.\S+$/.test(v || '');
exports.registro = (req, res, next) => {
  const b = req.body || {};
  if (!String(b.nombre || '').trim() || !email(b.email) || String(b.password || '').length < 6)
    return next(fallo(400, 'Nombre, correo válido y contraseña de 6 caracteres o más son obligatorios.'));
  next();
};
exports.login = (req, res, next) =>
  email(req.body?.email) && req.body.password ? next() : next(fallo(400, 'Correo y contraseña son obligatorios.'));
