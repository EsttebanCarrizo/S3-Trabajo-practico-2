import SuperHeroRepository from "../repositories/SuperHeroRepository.mjs";

export async function obtenerSuperheroesPorId(id) {
    return await SuperHeroRepository.obtenerPorId(id);
}

export async function obtenerTodosLosSuperheroes() {
    return await SuperHeroRepository.obtenerTodos();
}

export async function buscarSuperheroesPorAtributo(atributo, valor) {
    return await SuperHeroRepository.buscarPorAtributo(atributo, valor);
}

export async function obtenerSuperheroeMayorDe30() {
    return await SuperHeroRepository.obtenerMayorDe30();
}

/*Sprint 3*/
export async function crearSuperheroe(datos){
    return await SuperHeroRepository.crearSuperheroe(datos);
}

export async function actualizarSuperheroe(id,datosActualizados){
    return await SuperHeroRepository.actualizar(id,datosActualizados);
}

export async function borrarSuperheroeId(id){
    return await SuperHeroRepository.borrarSuperheroeId(id);
}

export async function eliminarTodosSuperheroesPorNombre(nombre){
    return await SuperHeroRepository.eliminarPorNombre(nombre);
}