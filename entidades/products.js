const faker = require('faker');

function generateProduct(id, categories, brands) {
  return {
    id,
    image: faker.image.imageUrl(),
    productName: faker.commerce.productName(),
    description: faker.lorem.sentence(),
    price: faker.commerce.price(),
    stock: faker.datatype.number({ min: 1, max: 100 }),
    categoryId: categories[faker.datatype.number({ min: 0, max: categories.length - 1 })].id,
    brandId: brands[faker.datatype.number({ min: 0, max: brands.length - 1 })].id,
  };
}

function generateProducts(size, categories, brands) {
  return Array.from({ length: size }, (_, i) => generateProduct(i + 1, categories, brands));
}

module.exports = { generateProduct, generateProducts };
