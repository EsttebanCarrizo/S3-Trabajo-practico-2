class IRepository {
    obtenerPorId(id) {
        throw new Error("Metodo 'obtenerPorId(id)' no implementado");
    }
    obtenerTodos() {
        throw new Error("Metodo 'ObtenerTodos()' no implementado");
    }
    buscarPorAtributo(atributo, valor) {
        throw new Error("Metodo 'buscarPorAtributo' no implementado");
    }
    obtenerMayorDe30() {
        throw new Error("Metodo 'obtenerMayorDe30' no implementado");
    }
}

export default IRepository;