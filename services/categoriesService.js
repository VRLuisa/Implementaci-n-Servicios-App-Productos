const { categories } = require('../data');

class CategoriesService {
  // obtener todas las categorías
  getAll() {
    return categories;
  }

  // obtener una categoría por id
  getById(id) {
    return categories.find(c => c.id === Number(id));
  }

  // crear una nueva categoría
  create(data) {
    // revisa si hay elementos en el arreglo, obtiene el id más alto que existe, suma 1 sino inicia en 1
    const newId = categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 1;

    const newCategory = {
      id: newId,
      ...data  // copia automáticamente categoryName, description y active del body
    };

    categories.push(newCategory);
    return newCategory;
  }

  // actualizar categoría
  update(id, changes) {
    // buscar la categoría por su id y si no se encuentra, lanzar un error
    const index = categories.findIndex(c => c.id === Number(id));
    if (index === -1) {
      throw new Error('Categoría no encontrada');
    }

    const category = categories[index];
    // se actualiza manteniendo las propiedades previas y aplicando los cambios nuevos
    categories[index] = {
      ...category,   // conserva los datos anteriores
      ...changes     // aplica solo los campos enviados en el body
    };
    return categories[index];
  }


  // eliminar categoría
  delete(id) {
    const index = categories.findIndex(c => c.id === Number(id));
    if (index === -1) return null;

    const deleted = categories[index];
    categories.splice(index, 1);
    return deleted;
  }
}

module.exports = CategoriesService;
