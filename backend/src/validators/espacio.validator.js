const fallo = require('../utils/error');
module.exports = (req, res, next) => {
  const b = req.body || {};
  if (!String(b.nombre || '').trim() || !String(b.ubicacion || '').trim() ||
      !Number.isInteger(+b.capacidad) || +b.capacidad < 1 || !b.tarifa_hora || !(+b.tarifa_hora >= 0))
    return next(fallo(400, 'Revisa nombre, ubicación, capacidad y tarifa.'));
  next();
};
