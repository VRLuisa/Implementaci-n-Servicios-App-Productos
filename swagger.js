// swagger.js
// 02/11/25   Configuración de Swagger para documentar la API

// importaciones
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// configuración base de Swagger
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Documentación de la API - Tienda Faker',
    version: '1.0.0',
    description: 'API de Tienda Faker implementada con Swagger',
  },
  servers: [
    {
      url: 'http://localhost:3000/',
      description: 'Servidor de desarrollo',
    },
  ],
};

// opciones para buscar los archivos con las rutas documentadas
const options = {
  swaggerDefinition,
  apis: ['./routes/*.js'], 
};

// generar el objeto Swagger
const swaggerSpec = swaggerJSDoc(options);

// función para montar Swagger en Express
function setupSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// exportar la función
module.exports = setupSwagger;
