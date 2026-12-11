const fs = require('fs');
module.exports = (err, req, res, next) => {
  console.error('[ERROR BACKEND]:', err.message);
  if (req.file) fs.unlink(req.file.path, () => {});
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ ok: false, mensaje: 'La foto debe pesar menos de 1 MB.' });
  if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ ok: false, mensaje: 'Ese registro ya existe.' });
  if (err.code === 'ER_ROW_IS_REFERENCED_2') return res.status(409).json({ ok: false, mensaje: 'No se puede eliminar, tiene reservas.' });
  if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ ok: false, mensaje: 'El espacio o servicio no existe.' });
  const status = err.statusCode || err.status || 500;
  res.status(status).json({ ok: false, mensaje: status === 500 ? 'Error interno del servidor.' : err.message });
};
