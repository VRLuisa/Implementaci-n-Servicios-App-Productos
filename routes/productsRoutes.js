// routes/productsRoutes.js
// 02/11/25   Rutas de productos con Swagger, manejo de errores y validaciones de relaciones

const express = require('express');
const ProductsService = require('../services/productService');
const { categories, brands } = require('../data');   // para validar relaciones
const router = express.Router();

const service = new ProductsService();


// GET /products  (obtener todos los productos)
/**
 * @swagger
 * tags:
 *   - name: Products
 *     description: endpoints relacionados con los productos
 *
 * /products:
 *  get:
 *    summary: obtiene la lista de todos los productos
 *    tags: [Products]
 *    responses:
 *      200:
 *        description: lista de productos existentes en el sistema
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items:
 *                type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                  productName:
 *                    type: string
 *                  description:
 *                    type: string
 *                  image:
 *                    type: string
 *                  price:
 *                    type: number
 *                  stock:
 *                    type: integer
 *                  categoryId:
 *                    type: integer
 *                  brandId:
 *                    type: integer
 */
router.get('/', async (req, res, next) => {
  try {
    const allProducts = await service.getAll();     // obtener todos los productos
    res.json(allProducts);
  } catch (error) {
    next(error);    // enviar error al middleware de manejo de errores
  }
});


// GET /products/{id}  (obtener un producto por id)
/**
 * @swagger
 * /products/{id}:
 *  get:
 *    summary: obtiene un producto por id
 *    tags: [Products]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id del producto
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: producto encontrado
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                id:
 *                  type: string
 *                productName:
 *                  type: string
 *                price:
 *                  type: number
 *                description:
 *                  type: string
 *                image:
 *                  type: string
 *                stock:
 *                  type: integer
 *                categoryId:
 *                  type: integer
 *                brandId:
 *                  type: integer
 *      404:
 *        description: producto no encontrado
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;                 // extraer id de los parámetros
    const product = await service.getById(id); // buscar producto por id
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
});


// GET /products/category/{categoryId}  (obtener productos por categoría)
/**
 * @swagger
 * /products/category/{categoryId}:
 *  get:
 *    summary: obtiene los productos asociados a una categoría específica
 *    tags: [Products]
 *    parameters:
 *      - in: path
 *        name: categoryId
 *        required: true
 *        description: id de la categoría
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: lista de productos pertenecientes a la categoría
 *      404:
 *        description: categoría no encontrada
 */
router.get('/category/:categoryId', async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    // validar existencia de la categoría antes de buscar
    const catExists = categories.some(c => c.id === Number(categoryId));
    if (!catExists) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }

    const productsByCat = await service.getByCategory(categoryId);
    res.json(productsByCat);
  } catch (error) {
    next(error);
  }
});


// GET /products/brand/{brandId}  (obtener productos por marca)
/**
 * @swagger
 * /products/brand/{brandId}:
 *  get:
 *    summary: obtiene los productos asociados a una marca específica
 *    tags: [Products]
 *    parameters:
 *      - in: path
 *        name: brandId
 *        required: true
 *        description: id de la marca
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: lista de productos de la marca
 *      404:
 *        description: marca no encontrada
 */
router.get('/brand/:brandId', async (req, res, next) => {
  try {
    const { brandId } = req.params;

    // validar existencia de la marca antes de buscar
    const brandExists = brands.some(b => b.id === Number(brandId));
    if (!brandExists) {
      return res.status(404).json({ message: 'Marca no encontrada' });
    }

    const productsByBrand = await service.getByBrand(brandId);
    res.json(productsByBrand);
  } catch (error) {
    next(error);
  }
});


// POST /products  (crear un nuevo producto)
/**
 * @swagger
 * /products:
 *  post:
 *    summary: crea un nuevo producto en el sistema
 *    tags: [Products]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              productName:
 *                type: string
 *              description:
 *                type: string
 *              image:
 *                type: string
 *              price:
 *                type: number
 *              stock:
 *                type: integer
 *              categoryId:
 *                type: integer
 *              brandId:
 *                type: integer
 *    responses:
 *      201:
 *        description: producto creado exitosamente
 *      400:
 *        description: validación fallida (marca o categoría inexistentes)
 */
router.post('/', async (req, res, next) => {
  try {
    const body = req.body;

    // validar que la categoría y la marca existan
    const catOk = categories.some(c => c.id === Number(body.categoryId));
    const brandOk = brands.some(b => b.id === Number(body.brandId));

    if (!catOk || !brandOk) {
      return res.status(400).json({
        message: 'Validación fallida',
        detail: 'categoryId y brandId deben existir para crear el producto',
      });
    }

    const newProduct = await service.create(body);
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
});


// PUT /products/{id}  (actualizar producto existente)
/**
 * @swagger
 * /products/{id}:
 *  put:
 *    summary: actualiza un producto existente por su id
 *    tags: [Products]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id del producto
 *        schema:
 *          type: string
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              productName:
 *                type: string
 *              description:
 *                type: string
 *              image:
 *                type: string
 *              price:
 *                type: number
 *              stock:
 *                type: integer
 *              categoryId:
 *                type: integer
 *              brandId:
 *                type: integer
 *    responses:
 *      200:
 *        description: producto actualizado exitosamente
 *      400:
 *        description: validación fallida (marca o categoría inexistentes)
 *      404:
 *        description: producto no encontrado
 */
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const changes = req.body;

    // validar si envían nuevos ids que existan
    if (changes.categoryId !== undefined) {
      const catOk = categories.some(c => c.id === Number(changes.categoryId));
      if (!catOk) {
        return res.status(400).json({
          message: 'Validación fallida',
          detail: 'categoryId no existe',
        });
      }
    }

    if (changes.brandId !== undefined) {
      const brandOk = brands.some(b => b.id === Number(changes.brandId));
      if (!brandOk) {
        return res.status(400).json({
          message: 'Validación fallida',
          detail: 'brandId no existe',
        });
      }
    }

    const updatedProduct = await service.update(id, changes);
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
});


// DELETE /products/{id}  (eliminar producto por id)
/**
 * @swagger
 * /products/{id}:
 *  delete:
 *    summary: elimina un producto por su id
 *    tags: [Products]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id del producto
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: producto eliminado correctamente
 *      404:
 *        description: producto no encontrado
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await service.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto eliminado', id: deleted.id });
  } catch (error) {
    next(error);
  }
});


// exportación del router
module.exports = router;
