import express from 'express';

import {
    obtenerSuperheroeMayoresDe30Controller,
    obtenerSuperheroePorIdController,
    obtenerTodosLosSuperheroesController,
    buscarSuperheroePorAtributoController,
    crearSuperheroeController,
    actualizarSuperheroeController,
    borrarSuperheroeIdController,
    eliminarTodosSuperheroesPorNombreController
} from '../controllers/superheroesController.mjs';

const router = express.Router();

router.get('/heroes',obtenerTodosLosSuperheroesController);
router.get('/heroes/:id',obtenerSuperheroePorIdController);
router.get('/heroes/buscar/:atributo/:valor',buscarSuperheroePorAtributoController);
router.get('/heroes/mayores-30',obtenerSuperheroeMayoresDe30Controller);
router.post('/Nuevoheroes',crearSuperheroeController);
router.put('/heroeActualizado/:id',actualizarSuperheroeController);
router.delete('/heroeBorrado/:id',borrarSuperheroeIdController);
router.delete('/heroeEliminar/:nombreSuperheroe',eliminarTodosSuperheroesPorNombreController);
export default router;