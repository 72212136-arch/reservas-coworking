const { pool } = require('../config/db');
const base = `SELECT r.*, e.nombre espacio, u.email usuario FROM reservas r
  JOIN espacios e ON e.id = r.espacio_id JOIN usuarios u ON u.id = r.usuario_id`;
exports.listar = async usuarioId => (await pool.query(
  `${base} ${usuarioId ? 'WHERE r.usuario_id = ?' : ''} ORDER BY r.fecha, r.hora_inicio`, usuarioId ? [usuarioId] : []))[0];
// sin datos personales, para el calendario del cliente
exports.ocupadas = async desde => (await pool.query(
  `SELECT r.espacio_id, e.nombre espacio, r.fecha, r.hora_inicio, r.hora_fin, r.estado FROM reservas r
   JOIN espacios e ON e.id = r.espacio_id WHERE r.estado <> 'CANCELADA' AND r.fecha >= ? ORDER BY r.fecha, r.hora_inicio`, [desde]))[0];
exports.crearSiLibre = async (d, calcularTotal) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    // FOR UPDATE: dos personas no pueden reservar la misma sala a la vez
    const [[espacio]] = await conn.query('SELECT * FROM espacios WHERE id = ? FOR UPDATE', [d.espacio_id]);
    let res = { espacio };
    if (espacio && espacio.disponible) {
      const [cruce] = await conn.query(
        `SELECT id FROM reservas WHERE espacio_id = ? AND fecha = ? AND estado <> 'CANCELADA'
         AND hora_inicio < ? AND hora_fin > ?`, [d.espacio_id, d.fecha, d.hora_fin, d.hora_inicio]);
      if (!cruce.length) {
        const total = calcularTotal(espacio.tarifa_hora);
        const [r] = await conn.query('INSERT INTO reservas SET ?', [{ ...d, total }]);
        res = { espacio, id: r.insertId, total };
      }
    }
    await conn.commit();
    return res;
  } catch (e) { await conn.rollback(); throw e; }
  finally { conn.release(); }
};
exports.buscar = async id => (await pool.query('SELECT * FROM reservas WHERE id = ?', [id]))[0][0];
exports.cambiarEstado = (id, estado) => pool.query('UPDATE reservas SET estado = ? WHERE id = ?', [estado, id]);
exports.reporte = async () => (await pool.query(
  `SELECT e.nombre, COUNT(r.id) confirmadas, COALESCE(SUM(r.total),0) ingresos FROM espacios e
   LEFT JOIN reservas r ON r.espacio_id = e.id AND r.estado = 'CONFIRMADA' GROUP BY e.id, e.nombre`))[0];
