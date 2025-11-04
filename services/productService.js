const { products, categories, brands } = require('../data');

class ProductsService {
  // obtener todos los productos
  async getAll() {
    return products;
  }

  // obtener productos por categoría
  async getByCategory(categoryId) {
    return products.filter(p => p.categoryId === Number(categoryId));
  }

  // obtener productos por marca
  async getByBrand(brandId) {
    return products.filter(p => p.brandId === Number(brandId));
  }

  // obtener producto por id
  async getById(id) {
    return products.find(p => p.id === Number(id));
  }

  // crear producto
  async create(data) {
    // revisa si hay elementos en el arreglo, obtiene el id más alto que existe, suma 1 sino inicia en 1
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;

    const newProduct = {
      id: newId,
      ...data  // genera una copia de todas las propiedades enviadas en el body
    };

    products.push(newProduct);
    return newProduct;
  }

  // actualizar producto
  async update(id, changes) {
    // busca el producto para actualizar sino devuelve que no se encontro
    const index = products.findIndex(p => p.id === Number(id));
    if (index === -1) {
      throw new Error('Producto no encontrado');
    }

    // actualizaciones parciales
    const product = products[index];
    products[index] = {
      ...product,
      ...changes
    };

    return products[index];
  }

  // eliminar producto
  async delete(id) {
    const index = products.findIndex(p => p.id === Number(id));
    if (index === -1) return null;

    const deleted = products[index];
    products.splice(index, 1);
    return deleted;
  }
}

module.exports = ProductsService;
