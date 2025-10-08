const express = require('express');
const UserService = require('../services/userService');
const router = express.Router();

const service = new UserService();

// Obtener todos los usuarios
router.get('/', (req, res) => {
  res.json(service.getAll());
});

// Obtener usuario por id
router.get('/:id', (req, res) => {
  const user = service.getById(req.params.id);
  if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json(user);
});

// Crear nuevo usuario
router.post('/', (req, res) => {
  try {
    const newUser = service.create(req.body);
    res.status(201).json({ message: 'Usuario creado', data: newUser });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Actualizar usuario
router.put('/:id', (req, res) => {
  const updatedUser = service.update(req.params.id, req.body);
  if (!updatedUser) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }
  res.json({ message: 'Usuario actualizado', data: updatedUser });
});

// Eliminar usuario
router.delete('/:id', (req, res) => {
  const deleted = service.delete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json({ message: 'Usuario eliminado', id: deleted.id });
});

module.exports = router;
