// importaciones
const express = require('express');
const routerApi = require('./routes/rutas');

// importar swagger y middlewares de error
const { logErrors, errorHandler } = require('./middlewares/errorHandler');
const setupSwagger = require('./swagger');

// instancia del servidor
const app = express();
const PORT = 3000;

// middleware para recibir datos JSON
app.use(express.json());

// ruta principal (pantalla de inicio)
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

// rutas principales
routerApi(app);

// implementación de Swagger
setupSwagger(app);

// middlewares de error
app.use(logErrors);
app.use(errorHandler);

// servidor escuchando
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
