const faker = require('faker');

function generateCategory(id) {
  return {
    id,
    categoryName: faker.commerce.department(),
    description: faker.lorem.sentence(),
    active: faker.datatype.boolean(),
  };
}

function generateCategories(size) {
  return Array.from({ length: size }, (_, i) => generateCategory(i + 1));
}

module.exports = { generateCategory, generateCategories };
