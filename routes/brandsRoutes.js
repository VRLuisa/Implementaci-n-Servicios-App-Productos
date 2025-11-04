// routes/brandsRoutes.js
// 02/11/25   Rutas de marcas con Swagger, manejo de errores y validación de relación con productos

const express = require('express');
const BrandsService = require('../services/brandsService');
const { products } = require('../data');   // para validar si la marca tiene productos asociados
const router = express.Router();

const service = new BrandsService();


// GET /brands  (obtener todas las marcas)
/**
 * @swagger
 * tags:
 *   - name: Brands
 *     description: endpoints relacionados con las marcas
 *
 * /brands:
 *  get:
 *    summary: obtiene la lista de todas las marcas registradas
 *    tags: [Brands]
 *    responses:
 *      200:
 *        description: lista de marcas disponibles
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items:
 *                type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                  brandName:
 *                    type: string
 *                  description:
 *                    type: string
 *                  active:
 *                    type: boolean
 */
router.get('/', async (req, res, next) => {
  try {
    const allBrands = await service.getAll();
    res.json(allBrands);
  } catch (error) {
    next(error);
  }
});


// GET /brands/{id}  (obtener una marca por id)
/**
 * @swagger
 * /brands/{id}:
 *  get:
 *    summary: obtiene una marca por su id
 *    tags: [Brands]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id de la marca
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: marca encontrada
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                id:
 *                  type: string
 *                brandName:
 *                  type: string
 *                description:
 *                  type: string
 *                active:
 *                  type: boolean
 *      404:
 *        description: marca no encontrada
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const brand = await service.getById(id);

    if (!brand) {
      return res.status(404).json({ message: 'Marca no encontrada' });
    }

    res.json(brand);
  } catch (error) {
    next(error);
  }
});


// POST /brands  (crear nueva marca)
/**
 * @swagger
 * /brands:
 *  post:
 *    summary: crea una nueva marca en el sistema
 *    tags: [Brands]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              brandName:
 *                type: string
 *              description:
 *                type: string
 *              active:
 *                type: boolean
 *    responses:
 *      201:
 *        description: marca creada exitosamente
 */
router.post('/', async (req, res, next) => {
  try {
    const body = req.body;
    const newBrand = await service.create(body);
    res.status(201).json(newBrand);
  } catch (error) {
    next(error);
  }
});


// PUT /brands/{id}  (actualizar marca existente)
/**
 * @swagger
 * /brands/{id}:
 *  put:
 *    summary: actualiza los datos de una marca existente
 *    tags: [Brands]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id de la marca a actualizar
 *        schema:
 *          type: string
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              brandName:
 *                type: string
 *              description:
 *                type: string
 *              active:
 *                type: boolean
 *    responses:
 *      200:
 *        description: marca actualizada correctamente
 *      404:
 *        description: marca no encontrada
 */
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const changes = req.body;
    const updatedBrand = await service.update(id, changes);
    res.json(updatedBrand);
  } catch (error) {
    next(error);
  }
});


// DELETE /brands/{id}  (eliminar marca)
/**
 * @swagger
 * /brands/{id}:
 *  delete:
 *    summary: elimina una marca por su id
 *    tags: [Brands]
 *    description: Solo se puede eliminar una marca si no está asociada a ningún producto.
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id de la marca
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: marca eliminada correctamente
 *      400:
 *        description: no se puede eliminar porque está asociada a un producto
 *      404:
 *        description: marca no encontrada
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // validar si la marca está asociada a algún producto
    const hasProducts = products.some(p => p.brandId === Number(id));
    if (hasProducts) {
      return res.status(400).json({
        message: 'No se puede eliminar la marca',
        detail: 'Existen productos asociados a esta marca',
      });
    }

    const deleted = await service.delete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Marca no encontrada' });
    }

    res.json({ message: 'Marca eliminada correctamente', id: deleted.id });
  } catch (error) {
    next(error);
  }
});


// exportar el router
module.exports = router;
