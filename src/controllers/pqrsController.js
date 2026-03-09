import * as PqrsModel from "../models/pqrsModel.js";

// Obtener todas las PQRS
export const obtenerTodos = (req, res) => {
    try {
        const datos = PqrsModel.getAll();
        res.status(200).json({
        status: 200,
        mensaje: "PQRS obtenidas correctamente",
        datos: datos
        });
    } catch (error) {
        res.status(500).json({
        status: 500,
        mensaje: "Error interno al obtener las PQRS",
        datos: null
        });
    }
};

// Obtener una PQRS por su ID
export const obtenerPorId = (req, res) => {
    try {
        const dato = PqrsModel.getById(req.params.id);

        // Verificar si la PQRS existe
        if (!dato) {
        return res.status(404).json({
            status: 404,
            mensaje: "PQRS no encontrada",
            datos: null
        });
        }

        res.status(200).json({
        status: 200,
        mensaje: "PQRS encontrada correctamente",
        datos: dato
        });
    } catch (error) {
        res.status(500).json({
        status: 500,
        mensaje: "Error interno al obtener la PQRS",
        datos: null
        });
    }
};

// Crear una nueva PQRS
export const crear = (req, res) => {
    try {
        const nueva = PqrsModel.create(req.body);
        res.status(201).json({
        status: 201,
        mensaje: "PQRS creada correctamente",
        datos: nueva
        });
    } catch (error) {
        res.status(500).json({
        status: 500,
        mensaje: "Error interno al crear la PQRS",
        datos: null
        });
    }
};

// Actualizar una PQRS existente
export const actualizar = (req, res) => {
    try {
        const actualizada = PqrsModel.update(req.params.id, req.body);

        // Verificar si la PQRS existe
        if (!actualizada) {
        return res.status(404).json({
            status: 404,
            mensaje: "PQRS no encontrada para actualizar",
            datos: null
        });
        }

        res.status(200).json({
        status: 200,
        mensaje: "PQRS actualizada correctamente",
        datos: actualizada
        });
    } catch (error) {
        res.status(500).json({
        status: 500,
        mensaje: "Error interno al actualizar la PQRS",
        datos: null
        });
    }
};

// Eliminar una PQRS
export const eliminar = (req, res) => {
    try {
        const eliminada = PqrsModel.remove(req.params.id);

        // Verificar si la PQRS existe
        if (!eliminada) {
        return res.status(404).json({
            status: 404,
            mensaje: "PQRS no encontrada para eliminar",
            datos: null
        });
        }

        res.status(200).json({
        status: 200,
        mensaje: "PQRS eliminada correctamente",
        datos: null
        });
    } catch (error) {
        res.status(500).json({
        status: 500,
        mensaje: "Error interno al eliminar la PQRS",
        datos: null
        });
    }
};