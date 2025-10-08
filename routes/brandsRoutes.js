const express = require('express');
const BrandsService = require('../services/brandsService');
const router = express.Router();

const service = new BrandsService();

// Obtener todas las marcas
router.get('/', (req, res) => {
  res.json(service.getAll());
});

// Obtener marca por id
router.get('/:id', (req, res) => {
  const brand = service.getById(req.params.id);
  if (!brand) return res.status(404).json({ message: 'Marca no encontrada' });
  res.json(brand);
});

// Crear nueva marca
router.post('/', (req, res) => {
  try {
    const newBrand = service.create(req.body);
    res.status(201).json({ message: 'Marca creada', data: newBrand });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Actualizar marca
router.put('/:id', (req, res) => {
  const updatedBrand = service.update(req.params.id, req.body);
  if (!updatedBrand) {
    return res.status(404).json({ message: 'Marca no encontrada' });
  }
  res.json({ message: 'Marca actualizada', data: updatedBrand });
});

// Eliminar marca
router.delete('/:id', (req, res) => {
  const deleted = service.delete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Marca no encontrada' });
  res.json({ message: 'Marca eliminada', id: deleted.id });
});

module.exports = router;
