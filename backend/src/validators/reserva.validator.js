const fallo = require('../utils/error');
const hora = /^([01]\d|2[0-3]):[0-5]\d$/;
module.exports = (req, res, next) => {
  const { espacio_id, fecha, hora_inicio, hora_fin, motivo } = req.body || {};
  if (!Number.isInteger(+espacio_id) || !/^\d{4}-\d{2}-\d{2}$/.test(fecha) || !hora.test(hora_inicio) ||
      !hora.test(hora_fin) || !String(motivo || '').trim() || String(motivo).length > 200)
    return next(fallo(400, 'Completa bien todos los campos.'));
  if (hora_fin <= hora_inicio) return next(fallo(400, 'La hora de fin debe ser después del inicio.'));
  if (!(new Date(`${fecha}T${hora_inicio}:00-05:00`) > new Date())) return next(fallo(400, 'Fecha no válida o ya pasó.'));
  next();
};
