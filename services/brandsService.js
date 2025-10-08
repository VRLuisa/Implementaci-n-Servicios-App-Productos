const { brands } = require('../data');

class BrandsService {
  // obtener todas las marcas
  getAll() {
    return brands;
  }

  // obtener marca por id
  getById(id) {
    return brands.find(b => b.id === Number(id));
  }

  // crear marca
  create(data) {
    // revisa si hay elementos en el arreglo, obtiene el id más alto que existe, suma 1 sino inicia en 1
    const newId = brands.length ? Math.max(...brands.map(b => b.id)) + 1 : 1;

    const newBrand = {
      id: newId,
      ...data     // brandName, description y active del body
    };

    brands.push(newBrand);
    return newBrand;
  }

  // actualizar marca
  update(id, changes) {
    const index = brands.findIndex(b => b.id === Number(id));
    if (index === -1) {
      throw new Error('Brand no encontrada');
    }

    const brand = brands[index];
    brands[index] = {
      ...brand,     // conserva los datos anteriores
      ...changes    // aplica los cambios recibidos en el body
    };

    return brands[index];
  }


  // eliminar marca
  delete(id) {
    const index = brands.findIndex(b => b.id === Number(id));
    if (index === -1) return null;

    const deleted = brands[index];
    brands.splice(index, 1);
    return deleted;
  }
}

module.exports = BrandsService;
