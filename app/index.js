const http = require('http');
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  charset: 'utf8mb4',
});

const PORT = 4000;

http.createServer(async (req, res) => {
  if (req.url !== '/') {
    res.writeHead(404);
    return res.end();
  }

  try {
    const [juegos] = await pool.query(`
      SELECT j.id, j.titulo, j.horas, c.nombre AS consola
      FROM juegos j
      INNER JOIN consolas c ON j.consola_id = c.id
      ORDER BY j.id
    `);

    const filas = juegos.map((j) => `
      <tr class="juego">
        <td>${j.id}</td>
        <td>${j.titulo}</td>
        <td>${j.consola}</td>
        <td>${j.horas}</td>
      </tr>`).join('');

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>Biblioteca Gamer</title></head>
<body>
  <h1>Mi Biblioteca Gamer</h1>
  <p>Total de juegos: <strong id="total">${juegos.length}</strong></p>
  <table border="1">
    <tr><th>ID</th><th>Título</th><th>Consola</th><th>Horas</th></tr>
    ${filas}
  </table>
</body>
</html>`);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Error BD: ${err.message}\n`);
  }
}).listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
