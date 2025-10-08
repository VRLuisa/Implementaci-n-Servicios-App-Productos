const express = require('express');
const CategoriesService = require('../services/categoriesService');
const router = express.Router();

const service = new CategoriesService();

// Obtener todas las categorías
router.get('/', (req, res) => {
  res.json(service.getAll());
});

// Obtener categoría por id
router.get('/:id', (req, res) => {
  const category = service.getById(req.params.id);
  if (!category) return res.status(404).json({ message: 'Categoría no encontrada' });
  res.json(category);
});

// Crear nueva categoría
router.post('/', (req, res) => {
  try {
    const newCategory = service.create(req.body);
    res.status(201).json({ message: 'Categoría creada', data: newCategory });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Actualizar categoría
router.put('/:id', (req, res) => {
  const updatedCategory = service.update(req.params.id, req.body);
  if (!updatedCategory) {
    return res.status(404).json({ message: 'Categoría no encontrada' });
  }
  res.json({ message: 'Categoría actualizada', data: updatedCategory });
});

// Eliminar categoría
router.delete('/:id', (req, res) => {
  const deleted = service.delete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Categoría no encontrada' });
  res.json({ message: 'Categoría eliminada', id: deleted.id });
});

module.exports = router;
