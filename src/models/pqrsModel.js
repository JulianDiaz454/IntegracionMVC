// Arreglo que simula la base de datos
let pqrs = [
    { id: 1, tipo: "Petición", descripcion: "Solicitud de información", estado: "pendiente" },
    { id: 2, tipo: "Queja", descripcion: "Mal servicio recibido", estado: "pendiente" }
];

// Retorna todas las PQRS registradas
export const getAll = () => {
    return pqrs;
};

// Retorna una PQRS según su ID
export const getById = (id) => {
    return pqrs.find(p => p.id === parseInt(id));
};

// Crea una nueva PQRS y la agrega al array
export const create = (data) => {
    const nueva = {
        id: pqrs.length + 1,
        ...data,
        estado: "pendiente"
    };
    pqrs.push(nueva);
    return nueva;
};

// Actualiza una PQRS existente según su ID
export const update = (id, data) => {
    const index = pqrs.findIndex(p => p.id === parseInt(id));
    if (index === -1) return null;
    pqrs[index] = { ...pqrs[index], ...data };
    return pqrs[index];
};

// Elimina una PQRS según su ID
export const remove = (id) => {
    const index = pqrs.findIndex(p => p.id === parseInt(id));
    if (index === -1) return null;
    const eliminada = pqrs[index];
    pqrs.splice(index, 1);
    return eliminada;
};