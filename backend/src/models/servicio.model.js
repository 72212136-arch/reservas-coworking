const { pool } = require('../config/db');
exports.listar = async () => (await pool.query('SELECT * FROM servicios ORDER BY nombre'))[0];
exports.crear = async nombre => (await pool.query('INSERT INTO servicios (nombre) VALUES (?)', [nombre]))[0].insertId;
exports.asignar = async (espacioId, ids) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('DELETE FROM espacio_servicios WHERE espacio_id = ?', [espacioId]);
    if (ids.length) await conn.query('INSERT INTO espacio_servicios VALUES ?', [ids.map(s => [espacioId, s])]);
    await conn.commit();
  } catch (e) { await conn.rollback(); throw e; }
  finally { conn.release(); }
};
