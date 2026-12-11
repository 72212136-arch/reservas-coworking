const bcrypt = require('bcryptjs');
const { pool } = require('./src/config/db');
(async () => {
  const hash = await bcrypt.hash('123456', 10);
  await pool.query('INSERT IGNORE INTO usuarios (nombre, email, password_hash, rol) VALUES ?', [[
    ['Admin Espacios', 'admin@cowork.pe', hash, 'ADMIN'],
    ['Jorge Salazar', 'jsalazar@empresa.pe', hash, 'CLIENTE']]]);
  console.log('Usuarios de prueba creados (clave 123456)');
  await pool.end();
})();
