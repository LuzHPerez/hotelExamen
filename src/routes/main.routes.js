const express = require ('express');
const router = express.Router();
const controller = require ('../controllers/main.controller');

// Ruta para la página principal, o sea, cuando entras al sitio
router.get('/',controller.index);

// Exportamos el router para que se pueda usar en la app principal
module.exports = router;