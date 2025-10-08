const faker = require('faker');

function generateUser(id) {
  return {
    id,
    name: faker.name.findName(),
    username: faker.internet.userName(),
    password: faker.internet.password(),
  };
}

function generateUsers(size) {
  return Array.from({ length: size }, (_, i) => generateUser(i + 1));
}

module.exports = { generateUser, generateUsers };
