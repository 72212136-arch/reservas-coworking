# API de Reservas de Espacios Coworking

1. Ejecutar `database.sql` en MySQL.
2. Copiar `.env.example` como `.env` y poner tu clave de MySQL.
3. `npm install`, luego `npm run seed` y `npm run dev`.

Probar: http://localhost:3000/api/health
Las rutas privadas piden `Authorization: Bearer <token>`.
Express 5 manda solo los errores de funciones async al middleware de errores.
Todas las rutas están en `src/routes/index.routes.js`.
