// routes/usersRoutes.js
// 02/11/25   Rutas de usuarios con Swagger y manejo de errores

const express = require('express');
const UserService = require('../services/userService');
const router = express.Router();

const service = new UserService();


// GET /users  (obtener todos los usuarios)
/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: endpoints relacionados con la gestión de usuarios
 *
 * /users:
 *  get:
 *    summary: obtiene la lista de todos los usuarios registrados
 *    tags: [Users]
 *    responses:
 *      200:
 *        description: lista de usuarios disponibles
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items:
 *                type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                  name:
 *                    type: string
 *                  username:
 *                    type: string
 *                  password:
 *                    type: string
 */
router.get('/', async (req, res, next) => {
  try {
    const allUsers = await service.getAll();   // obtener todos los usuarios
    res.json(allUsers);
  } catch (error) {
    next(error);
  }
});


// GET /users/{id}  (obtener usuario por id)
/**
 * @swagger
 * /users/{id}:
 *  get:
 *    summary: obtiene un usuario por su id
 *    tags: [Users]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id del usuario
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: usuario encontrado
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                id:
 *                  type: string
 *                name:
 *                  type: string
 *                username:
 *                  type: string
 *                password:
 *                  type: string
 *      404:
 *        description: usuario no encontrado
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;           // obtener id de los parámetros
    const user = await service.getById(id);

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});


// POST /users  (crear nuevo usuario)
/**
 * @swagger
 * /users:
 *  post:
 *    summary: crea un nuevo usuario en el sistema
 *    tags: [Users]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              name:
 *                type: string
 *              username:
 *                type: string
 *              password:
 *                type: string
 *    responses:
 *      201:
 *        description: usuario creado exitosamente
 */
router.post('/', async (req, res, next) => {
  try {
    const body = req.body;
    const newUser = await service.create(body);
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
});


// PUT /users/{id}  (actualizar usuario existente)
/**
 * @swagger
 * /users/{id}:
 *  put:
 *    summary: actualiza los datos de un usuario existente
 *    tags: [Users]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id del usuario a actualizar
 *        schema:
 *          type: string
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              name:
 *                type: string
 *              username:
 *                type: string
 *              password:
 *                type: string
 *    responses:
 *      200:
 *        description: usuario actualizado correctamente
 *      404:
 *        description: usuario no encontrado
 */
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const changes = req.body;
    const updatedUser = await service.update(id, changes);
    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
});


// DELETE /users/{id}  (eliminar usuario)
/**
 * @swagger
 * /users/{id}:
 *  delete:
 *    summary: elimina un usuario por su id
 *    tags: [Users]
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        description: id del usuario
 *        schema:
 *          type: string
 *    responses:
 *      200:
 *        description: usuario eliminado correctamente
 *      404:
 *        description: usuario no encontrado
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await service.delete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ message: 'Usuario eliminado correctamente', id: deleted.id });
  } catch (error) {
    next(error);
  }
});


// exportar el router
module.exports = router;
