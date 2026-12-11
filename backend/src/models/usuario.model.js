const { pool } = require('../config/db');
exports.buscarPorEmail = async email => (await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]))[0][0];
exports.crear = async (nombre, email, hash) =>
  (await pool.query('INSERT INTO usuarios (nombre, email, password_hash) VALUES (?,?,?)', [nombre, email, hash]))[0].insertId;
exports.listar = async () => (await pool.query('SELECT id, nombre, email, rol FROM usuarios ORDER BY id'))[0];
exports.cambiarRol = async (id, rol) => (await pool.query('UPDATE usuarios SET rol = ? WHERE id = ?', [rol, id]))[0].affectedRows;
