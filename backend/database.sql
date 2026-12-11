CREATE DATABASE IF NOT EXISTS db_reservas_espacios CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_reservas_espacios;
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('ADMIN','CLIENTE') NOT NULL DEFAULT 'CLIENTE'
);
CREATE TABLE espacios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  descripcion TEXT NULL,
  ubicacion VARCHAR(120) NOT NULL,
  capacidad INT NOT NULL,
  tarifa_hora DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  disponible BOOLEAN NOT NULL DEFAULT TRUE,
  foto_url VARCHAR(255) NULL
);
CREATE TABLE reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  espacio_id INT NOT NULL,
  usuario_id INT NOT NULL,
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  motivo VARCHAR(200) NOT NULL,
  total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  estado ENUM('PENDIENTE','CONFIRMADA','CANCELADA') NOT NULL DEFAULT 'PENDIENTE',
  CONSTRAINT fk_reserva_espacio FOREIGN KEY (espacio_id) REFERENCES espacios(id),
  CONSTRAINT fk_reserva_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
CREATE INDEX idx_reservas_espacio_fecha ON reservas(espacio_id, fecha, estado);
INSERT INTO espacios (nombre, ubicacion, capacidad, tarifa_hora) VALUES
('Sala Innovación A','Piso 2 - Ala Norte',12,45.00),
('Auditorio Tecnológico','Piso 1 - Hall Central',50,120.00);


CREATE TABLE pagos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  reserva_id INT NOT NULL,
  importe DECIMAL(10,2) NOT NULL,
  metodo ENUM('EFECTIVO','YAPE','PLIN','TARJETA') NOT NULL,
  estado ENUM('PENDIENTE','PAGADO','ANULADO') NOT NULL DEFAULT 'PENDIENTE',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reserva_id) REFERENCES reservas(id)
);

CREATE TABLE servicios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE espacio_servicios (
  espacio_id INT NOT NULL,
  servicio_id INT NOT NULL,
  PRIMARY KEY (espacio_id, servicio_id),
  FOREIGN KEY (espacio_id) REFERENCES espacios(id) ON DELETE CASCADE,
  FOREIGN KEY (servicio_id) REFERENCES servicios(id) ON DELETE CASCADE
);

CREATE TABLE notificaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  mensaje VARCHAR(255) NOT NULL,
  leida BOOLEAN NOT NULL DEFAULT FALSE,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

INSERT INTO servicios (nombre) VALUES
('Wi-Fi'),('Aire acondicionado'),('Pantalla Smart TV'),('Proyector'),
('Pizarra'),('Mesas y sillas'),('Videoconferencia'),('Café');

-- Falta poner ubicacion y precio por hora reales
INSERT INTO espacios (nombre, ubicacion, capacidad, tarifa_hora) VALUES
('Sala de reuniones pequeña','Por definir',4,0),
('Sala de reuniones mediana','Por definir',8,0),
('Sala de directorio','Por definir',14,0),
('Sala de capacitación','Por definir',20,0),
('Sala de conferencias','Por definir',60,0),
('Oficina privada','Por definir',4,0);
