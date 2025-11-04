const { generateUsers } = require('./entidades/users');
const { generateCategories } = require('./entidades/categories');
const { generateBrands } = require('./entidades/brands');
const { generateProducts } = require('./entidades/products');

// datos compartidos para todos los routers (así siempre será el mismo idcat y idbrand)
const users = generateUsers(10);
const categories = generateCategories(5);
const brands = generateBrands(5);
const products = generateProducts(20, categories, brands);

module.exports = { users, categories, brands, products };
