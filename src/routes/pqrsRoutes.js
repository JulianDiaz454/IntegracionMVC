import { Router } from "express";
import { obtenerTodos, obtenerPorId, crear, actualizar, eliminar } from "../controllers/pqrsController.js";

const router = Router();

// GET /pqrs - Obtener todas las PQRS
router.get("/", obtenerTodos);

// GET /pqrs/:id - Obtener una PQRS específica
router.get("/:id", obtenerPorId);

// POST /pqrs - Crear una nueva PQRS
router.post("/", crear);

// PUT /pqrs/:id - Actualizar una PQRS
router.put("/:id", actualizar);

// DELETE /pqrs/:id - Eliminar una PQRS
router.delete("/:id", eliminar);

export default router;