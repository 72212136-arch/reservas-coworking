require('dotenv').config();
const app = require('./src/app');
const { pool } = require('./src/config/db');
if (!process.env.JWT_SECRET) throw new Error('Falta JWT_SECRET en .env');
const PORT = process.env.PORT || 3000;
pool.query('SELECT 1')
  .then(() => app.listen(PORT, () => console.log(`API en puerto ${PORT}`)))
  .catch(err => {
    console.error('No se pudo conectar a MySQL:', err.message);
    process.exit(1);
  });