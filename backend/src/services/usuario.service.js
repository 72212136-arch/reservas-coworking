const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario.model');
const fallo = require('../utils/error');
exports.registrar = async ({ nombre, email, password }) => {
  if (await Usuario.buscarPorEmail(email)) throw fallo(409, 'Ese correo ya está registrado.');
  return Usuario.crear(nombre.trim(), email, await bcrypt.hash(password, 10));
};
exports.login = async ({ email, password }) => {
  const u = await Usuario.buscarPorEmail(email);
  if (!u || !(await bcrypt.compare(password, u.password_hash))) throw fallo(401, 'Correo o contraseña incorrectos.');
  const usuario = { id: u.id, nombre: u.nombre, email: u.email, rol: u.rol };
  const token = jwt.sign(usuario, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
  return { token, usuario };
};
exports.cambiarRol = async (id, rol, miId) => {
  if (!['ADMIN', 'CLIENTE'].includes(rol) || id === miId) throw fallo(400, 'Cambio de rol no permitido.');
  if (!(await Usuario.cambiarRol(id, rol))) throw fallo(404, 'El usuario no existe.');
};
