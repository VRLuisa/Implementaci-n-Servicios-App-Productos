const express = require('express');
const routerApi = require('./routes/rutas');

const app = express();
app.use(express.json());


app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Tienda con Faker</title>
      <style>
        body {
          background: #d8a0e4ff;
          font-family: Arial, sans-serif;
          text-align: center;
          padding: 80px;
          color: #333;
        }
        h1 {
          color: #872cb1ff;
          font-size: 3rem;
          margin-bottom: 40px;
        }
        p {
          font-size: 1.5rem;
          margin: 10px 0;
        }
      </style>
    </head>
    <body>
      <h1>🛍️ Tienda Faker</h1>
      <br>
      <p>Servidor de Luisa funcionando</p>
    </body>
    </html>
  `);
});

routerApi(app);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
