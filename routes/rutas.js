const usersRoutes = require('./usersRoutes');
const categoriesRoutes = require('./categoriesRoutes');
const brandsRoutes = require('./brandsRoutes');
const productsRoutes = require('./productsRoutes');

function routerApi(app) {
  app.use('/users', usersRoutes);
  app.use('/categories', categoriesRoutes);
  app.use('/brands', brandsRoutes);
  app.use('/products', productsRoutes);
}

module.exports = routerApi;

