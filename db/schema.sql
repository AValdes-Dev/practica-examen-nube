CREATE DATABASE IF NOT EXISTS gamer_db;
USE gamer_db;

CREATE TABLE IF NOT EXISTS consolas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS juegos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  horas INT NOT NULL,
  consola_id INT NOT NULL,
  FOREIGN KEY (consola_id) REFERENCES consolas(id)
);

INSERT INTO consolas (nombre) VALUES
  ('PC'),
  ('PS5'),
  ('Switch');

INSERT INTO juegos (titulo, horas, consola_id) VALUES
  ('Hollow Knight', 45, 1),
  ('Elden Ring', 120, 2),
  ('Zelda: Tears of the Kingdom', 95, 3),
 ('Cyberpunk 2077', 60, 1);
