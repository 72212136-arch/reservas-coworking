# Reservas Coworking

Proyecto completo en una sola carpeta:

- `backend/` → API REST (Node + Express + MySQL), puerto 3000
- `frontend/` → Página web (React + Vite), puerto 5173

## Pasos para ejecutarlo

1. Abre MySQL y ejecuta el archivo `backend/database.sql`.
2. En la carpeta `backend/`, copia `.env.example` como `.env`.
   Pon tu clave de MySQL en `DB_PASSWORD`.
3. En la carpeta principal, ejecuta:
   ```
   npm install
   npm run instalar
   ```
4. Carga los datos de prueba (solo la primera vez):
   ```
   npm run seed
   ```
5. Prende todo junto:
   ```
   npm run dev
   ```
6. Abre http://localhost:5173

## Comprobar que el backend funciona

http://localhost:3000/api/health debe responder `{"ok":true}`.

## Si algo falla

- Error "de red o CORS": el backend no está prendido, o `CORS_ORIGIN` en `backend/.env` no es `http://localhost:5173`.
- El frontend busca la API en `frontend/.env` (`VITE_API_URL=http://localhost:3000/api`).
