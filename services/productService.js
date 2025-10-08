const { products, categories, brands } = require('../data');

class ProductsService {
  // obtener todos los productos
  getAll() {
    return products;
  }

  // obtener productos por categoría
  getByCategory(categoryId) {
    return products.filter(p => p.categoryId === Number(categoryId));
  }

  // obtener productos por marca
  getByBrand(brandId) {
    return products.filter(p => p.brandId === Number(brandId));
  }

  // obtener producto por id
  getById(id) {
    return products.find(p => p.id === Number(id));
  }

  // crear producto
  create(data) {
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
  update(id, changes) {
    // busca el producto para actualizar sino devuelve que no se encontro
    const index = products.findIndex(p => p.id === Number(id));
    if (index === -1) {
      throw new Error('Producto no encontrado');
    }

    const product = products[index];
    // validar y actualiza si hay algun cambio por su relación
    if (categoryId !== undefined) {  //si se puso categoryId en el body
      const catOk = categories.find(c => c.id === Number(categoryId));  //si se envio revisa que si exista
      if (!catOk) throw new Error('categoryId inválido');   // si no existe lanza error
    }
    //lo mismo para brandId
    if (brandId !== undefined) {
      const brandOk = brands.find(b => b.id === Number(brandId));
      if (!brandOk) throw new Error('brandId inválido');
    }

    // actualizaciones parciales        no viene en la solicitud
    products[index] = {
      ...product,
      ...changes
    };

    return products[index];
  }

  // eliminar producto
  delete(id) {
    const index = products.findIndex(p => p.id === Number(id));
    if (index === -1) return null;

    const deleted = products[index];
    products.splice(index, 1);
    return deleted;
  }
}

module.exports = ProductsService;
