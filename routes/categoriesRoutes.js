// routes/categoriesRoutes.js
// 02/11/25   Rutas de categorías con Swagger, manejo de errores y validación de relación con productos

const express = require('express');
const CategoriesService = require('../services/categoriesService');
const { products } = require('../data');   // para validar si la categoría tiene productos asociados
const router = express.Router();

const service = new CategoriesService();


// GET /categories  (obtener todas las categorías)
/**
 * @swagger
 * tags:
 *   - name: Categories
 *     description: endpoints relacionados con las categorías
 *
 * /categories:
 *  get:
 *    summary: obtiene la lista de todas las categorías registradas
 *    tags: [Categories]
 *    responses:
 *      200:
 *        description: lista de categorías disponibles
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items:
 *                type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                  categoryName:
 *                    type: string
 *                  description:
 *                    type: string
 *                  active:
 *                    type: boolean
 */
router.get('/', async (req, res, next) => {
  try {
    const allCategories = await service.getAll();
    res.json(allCategories);
  } catch (error) {
    next(error);
  }
});


// GET /categories/{id}  (obtener una categoría por id)
/**
 * @swagger
 * /categories/{id}:
 *  get:
 *    summary: obtiene una categoría por su id
 *    tags: [Categories]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id de la categoría
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: categoría encontrada
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                id:
 *                  type: string
 *                categoryName:
 *                  type: string
 *                description:
 *                  type: string
 *                active:
 *                  type: boolean
 *      404:
 *        description: categoría no encontrada
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await service.getById(id);

    if (!category) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }

    res.json(category);
  } catch (error) {
    next(error);
  }
});


// POST /categories  (crear nueva categoría)
/**
 * @swagger
 * /categories:
 *  post:
 *    summary: crea una nueva categoría
 *    tags: [Categories]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              categoryName:
 *                type: string
 *              description:
 *                type: string
 *              active:
 *                type: boolean
 *    responses:
 *      201:
 *        description: categoría creada exitosamente
 */
router.post('/', async (req, res, next) => {
  try {
    const body = req.body;
    const newCategory = await service.create(body);
    res.status(201).json(newCategory);
  } catch (error) {
    next(error);
  }
});


// PUT /categories/{id}  (actualizar categoría existente)
/**
 * @swagger
 * /categories/{id}:
 *  put:
 *    summary: actualiza los datos de una categoría existente
 *    tags: [Categories]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id de la categoría a actualizar
 *        schema:
 *          type: string
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              categoryName:
 *                type: string
 *              description:
 *                type: string
 *              active:
 *                type: boolean
 *    responses:
 *      200:
 *        description: categoría actualizada correctamente
 *      404:
 *        description: categoría no encontrada
 */
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const changes = req.body;
    const updatedCategory = await service.update(id, changes);
    res.json(updatedCategory);
  } catch (error) {
    next(error);
  }
});


// DELETE /categories/{id}  (eliminar categoría)
/**
 * @swagger
 * /categories/{id}:
 *  delete:
 *    summary: elimina una categoría por su id
 *    tags: [Categories]
 *    description: Solo se puede eliminar una categoría si no está asociada a ningún producto.
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id de la categoría
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: categoría eliminada correctamente
 *      400:
 *        description: no se puede eliminar porque está asociada a un producto
 *      404:
 *        description: categoría no encontrada
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // verificar si la categoría está asociada a algún producto
    const hasProducts = products.some(p => p.categoryId === Number(id));
    if (hasProducts) {
      return res.status(400).json({
        message: 'No se puede eliminar la categoría',
        detail: 'Existen productos asociados a esta categoría',
      });
    }

    const deleted = await service.delete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }

    res.json({ message: 'Categoría eliminada correctamente', id: deleted.id });
  } catch (error) {
    next(error);
  }
});


// exportar el router
module.exports = router;
