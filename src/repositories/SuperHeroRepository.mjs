import superHero from "../models/SuperHero.mjs";
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
        return await superHero.findById(id);
    }
    async obtenerTodos() {
        return await superHero.find({});
    }
    async buscarPorAtributo(atributo, valor) {
        return await superHero.find({[atributo]:valor});
        //obtener super heroes por atributo//
    }
    async obtenerMayorDe30() {
        return await superHero.find({edad:{$gt:30}});
        //obtener super heroes mayores a 30 años//
    }
    /*Sprint 3*/
    async crearSuperheroe(datos){
        const nuevoHeroe = new superHero(datos);
        return await nuevoHeroe.save();
    }
    async actualizar(id,datosActualizados){
        return await superHero.findByIdAndUpdate(id,datosActualizados,{new: true});
    }
    async borrarSuperheroeId(id){
        return await superHero.findByIdAndDelete(id);
    }
    async eliminarPorNombre(nombre){
        //busca todos los heroes antes de eliminarlos//
        const superheroesParaEliminar = await superHero.find({nombreSuperHeroe: nombre});

        if(superheroesParaEliminar.length === 0){
            return null;
        };

        await superHero.deleteMany({nombreSuperHeroe: nombre});

        return superheroesParaEliminar;
    }

}

export default new SuperHeroRepository();