const { pool } = require('../config/db');
exports.listar = async usuarioId => (await pool.query(
  `SELECT p.*, r.usuario_id FROM pagos p JOIN reservas r ON r.id = p.reserva_id
   ${usuarioId ? 'WHERE r.usuario_id = ?' : ''} ORDER BY p.id DESC`, usuarioId ? [usuarioId] : []))[0];
exports.crearSiNoHay = async (reserva, metodo) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('SELECT id FROM reservas WHERE id = ? FOR UPDATE', [reserva.id]);
    const [hay] = await conn.query("SELECT id FROM pagos WHERE reserva_id = ? AND estado <> 'ANULADO'", [reserva.id]);
    let id = null;
    if (!hay.length) {
      const [r] = await conn.query('INSERT INTO pagos (reserva_id, importe, metodo) VALUES (?,?,?)', [reserva.id, reserva.total, metodo]);
      id = r.insertId;
    }
    await conn.commit();
    return id;
  } catch (e) { await conn.rollback(); throw e; }
  finally { conn.release(); }
};
exports.buscar = async id => (await pool.query(
  'SELECT p.*, r.usuario_id FROM pagos p JOIN reservas r ON r.id = p.reserva_id WHERE p.id = ?', [id]))[0][0];
exports.confirmar = id => pool.query("UPDATE pagos SET estado = 'PAGADO' WHERE id = ?", [id]);
exports.anular = reservaId => pool.query("UPDATE pagos SET estado = 'ANULADO' WHERE reserva_id = ?", [reservaId]);
