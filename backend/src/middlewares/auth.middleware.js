const jwt = require('jsonwebtoken');
const fallo = require('../utils/error');
const verificarToken = (req, res, next) => {
  const token = (req.headers.authorization || '').split(' ')[1];
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { next(fallo(401, 'Token inválido o expirado.')); }
};
const verificarRol = roles => (req, res, next) =>
  roles.includes(req.user.rol) ? next() : next(fallo(403, 'No tienes permiso.'));
module.exports = { verificarToken, verificarRol };
