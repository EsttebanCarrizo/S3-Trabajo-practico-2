import superHero from '../models/SuperHero.mjs';
import {buscarSuperheroesPorAtributo, obtenerSuperheroeMayorDe30,obtenerSuperheroesPorId,obtenerTodosLosSuperheroes,
crearSuperheroe,
actualizarSuperheroe,
borrarSuperheroeId,eliminarTodosSuperheroesPorNombre} from '../services/superheroesService.mjs';

import {renderizarSuperheroe, renderizarListaSuperheroe} from '../views/responseView.mjs';

export async function obtenerSuperheroePorIdController(req, res) {
    console.log(`Estamos dentro de obtenerSuperheroePorIdController`);
    try {
        const {id} = req.params;
        const superheroe = await obtenerSuperheroesPorId(id);
        if(!superheroe){
            return res.status(404).send({mensaje: 'Superheroe no encontrado'});
        }

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch(error) {
    res.status(500).send({mensaje:'Error al obtener el superheroe', error:error.message});
    }
}

export async function obtenerTodosLosSuperheroesController(req, res) {
    console.log(`Estamos dentro de obtenerTodosLosSuperheroesController`);
    try {
        const superheroe = await obtenerTodosLosSuperheroes();

        const superheroeFormateado = renderizarListaSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch(error) {
    res.status(500).send({mensaje:'Error al obtener el superheroe', error:error.message});
    }
}

export async function buscarSuperheroePorAtributoController(req, res) {
    console.log(`Estamos dentro de buscarSuperheroePorAtributoController`);
    try {
        const {atributo, valor} = req.params;
        const superheroe = await buscarSuperheroesPorAtributo(atributo, valor);
        if(superheroe.length === 0){
            return res.status(404).send({mensaje: 'No se encontraron superheroes con ese atributo'});
        }

        const superheroeFormateado = renderizarListaSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch(error) {
    res.status(500).send({mensaje:'Error al obtener el superheroe', error:error.message});
    }

}

export async function obtenerSuperheroeMayoresDe30Controller(req, res) {
    console.log(`Estamos dentro de obtenerSuperheroeMayoresDe30Controller`);
    try {
        const superheroe = await obtenerSuperheroeMayorDe30();
        if(superheroe.length === 0){
            return res.status(404).send({mensaje: 'No se encontraron superheroes mayores de 30 años'});
        }

        const superheroeFormateado = renderizarListaSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch(error) {
    res.status(500).send({mensaje:'Error al obtener el superheroe', error:error.message});
    }

}

/*Sprint 3*/
export async function crearSuperheroeController(req, res){
    console.log("Estamos dentro de crearSuperheroeController");
    try{
        const datos = req.body;
        const nuevoHeroe = await crearSuperheroe(datos);

        res.status(200).json(nuevoHeroe);
    } catch (error){
        res.status(500).send({mensaje:'Error al crear el superheroe',error:error.message})
    }
}

export async function actualizarSuperheroeController(req,res){
    console.log("Estamos dentro de actualziarSuperheroeController");
    try{
        const {id}=req.params;
        const datosActualizados = req.body;

        const superheroeActualizado = await actualizarSuperheroe(id,datosActualizados);

        if(!superheroeActualizado){
            return res.status(404).send({mensaje: 'Superheroe no encontrado'});
        }
        res.status(200).json(superheroeActualizado);
    } catch (error){
        res.status(500).send({mensaje:'Error al actualizar superheroe',error:error.message})
    }
}

export async function borrarSuperheroeIdController(req,res){
    console.log('Estamos dentro de borrarSuperheroeId');
    try{
        const{id} = req.params;
        const borrarSuperheroe = await borrarSuperheroeId(id);

        if(!borrarSuperheroe){
            return res.status(404).send({mensaje: 'Superheroe no encontrado'});
        }

        res.status(200).json({
            mensaje:'Superheroe borrado correctamente',superheroe: borrarSuperheroe
        });
    } catch(error){
        res.status(500).send({mensaje:'error al eliminar super heroe',error:error.message});
    }
}

export async function eliminarTodosSuperheroesPorNombreController(req,res){
    console.log('Estamos dentro de [eliminarTodosSuperheroesPorNombreController]');

    try{
        const {nombreSuperheroe} = req.params;

        const superheroesEliminados = await eliminarTodosSuperheroesPorNombre(nombreSuperheroe);

        if(!superheroesEliminados){
            return res.status(404).send({mensaje: 'Superheroe no encontrado'});
        }

        res.status(200).send({
            mensaje:'Super borrado corectamete',superheroe: superheroesEliminados
        });
    } catch(error){
        res.status(500).send({mensaje:'error al eliminar super heroe',error:error.message});
    }
}