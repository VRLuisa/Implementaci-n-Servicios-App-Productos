const express = require('express');
const ProductsService = require('../services/productService');
const router = express.Router();

const service = new ProductsService();

// obtener todos
router.get('/', (req, res) => {
  res.json(service.getAll());
});

// obetner por categoría
router.get('/category/:categoryId', (req, res) => {
  const { categoryId } = req.params;
  res.json(service.getByCategory(categoryId));
});

// obtener por marca
router.get('/brand/:brandId', (req, res) => {
  const { brandId } = req.params;
  res.json(service.getByBrand(brandId));
});

// obtener por id
router.get('/:id', (req, res) => {
  const product = service.getById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json(product);
});

//  crear
router.post('/', (req, res) => {
  try {
    const newProduct = service.create(req.body);
    res.status(201).json({ message: 'Producto creado', data: newProduct });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//  actualizar
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const changes = req.body;

  try {
    const updated = service.update(id, changes);
    if (!updated) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto actualizado', data: updated });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// eliminar
router.delete('/:id', (req, res) => {
  const deleted = service.delete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json({ message: 'Producto eliminado', id: deleted.id });
});

module.exports = router;
