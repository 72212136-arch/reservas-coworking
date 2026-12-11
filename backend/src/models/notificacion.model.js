const { pool } = require('../config/db');
exports.crear = (usuarioId, mensaje) => pool.query('INSERT INTO notificaciones (usuario_id, mensaje) VALUES (?,?)', [usuarioId, mensaje]);
exports.listar = async usuarioId => (await pool.query('SELECT * FROM notificaciones WHERE usuario_id = ? ORDER BY id DESC', [usuarioId]))[0];
exports.leida = async (id, usuarioId) =>
  (await pool.query('UPDATE notificaciones SET leida = TRUE WHERE id = ? AND usuario_id = ?', [id, usuarioId]))[0].affectedRows;
