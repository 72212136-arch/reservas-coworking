const { pool } = require('../config/db');
exports.listar = async ({ search, capacidad, limit, offset }) => {
  const where = 'WHERE nombre LIKE ? AND capacidad >= ?', p = [`%${search}%`, capacidad];
  const [data] = await pool.query(`SELECT e.*, (SELECT GROUP_CONCAT(s.nombre SEPARATOR ', ') FROM espacio_servicios x JOIN servicios s ON s.id = x.servicio_id WHERE x.espacio_id = e.id) servicios FROM espacios e ${where} ORDER BY id LIMIT ? OFFSET ?`, [...p, limit, offset]);
  const [[{ total }]] = await pool.query(`SELECT COUNT(*) total FROM espacios ${where}`, p);
  return { data, total };
};
exports.crear = async d => (await pool.query('INSERT INTO espacios SET ?', [d]))[0].insertId;
exports.actualizar = async (id, d) => (await pool.query('UPDATE espacios SET ? WHERE id = ?', [d, id]))[0].affectedRows;
exports.eliminar = async id => (await pool.query('DELETE FROM espacios WHERE id = ?', [id]))[0].affectedRows;
