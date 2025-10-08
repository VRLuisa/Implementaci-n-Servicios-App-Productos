const faker = require('faker');

function generateBrand(id) {
  return {
    id,
    brandName: faker.company.companyName(),
    description: faker.lorem.sentence(),
    active: faker.datatype.boolean(),
  };
}

function generateBrands(size) {
  return Array.from({ length: size }, (_, i) => generateBrand(i + 1));
}

module.exports = { generateBrand, generateBrands };
