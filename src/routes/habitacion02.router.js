const express = require("express");
const router = express.Router();
const controller = require("../controllers/habitacion02.controller");

// Ruta para mostrar el formulario de crear habitación (cuando le das a "agregar nueva")
router.get("/create02", controller.create);

// Ruta para ver la lista de todas las habitaciones
router.get("/", controller.index);

// Ruta para ver los detalles de una habitación específica (por id)
router.get("/:id", controller.show);

// Ruta para guardar una nueva habitación (cuando envías el formulario)
router.post("/", controller.store);

// Exportamos el router para que se pueda usar en la app principal
module.exports = router;