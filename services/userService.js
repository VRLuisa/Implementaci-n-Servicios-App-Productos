const { users } = require('../data');

class UserService {
  // obtener todos los usuarios
  getAll() {
    return users;
  }

  // obtener un usuario por id
  getById(id) {
    return users.find(u => u.id === Number(id));
  }

  // crear un usuario
  create(data) {
    // revisa si hay elementos en el arreglo, obtiene el id más alto que existe, suma 1 sino inicia en 1
    const newId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;

    const newUser = {
    id: newId,
    ...data  // copia automáticamente name, username y password del body
    };

    users.push(newUser);
    return newUser;
  }

  // actualizar un usuario
  update(id, changes) {
    const index = users.findIndex(u => u.id === Number(id));
    if (index === -1) {
      throw new Error('Usuario no encontrado');
    }

    const user = users[index];
    users[index] = {
      ...user,    // conserva los datos anteriores
      ...changes   // aplica solo los campos enviados en el body
    };

    return users[index];
  }


  // eliminar un usuario
  delete(id) {
    const index = users.findIndex(u => u.id === Number(id));
    if (index === -1) return null;

    const deleted = users[index];
    users.splice(index, 1);
    return deleted;
  }
}

module.exports = UserService;
