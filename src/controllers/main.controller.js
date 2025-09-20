const path = require("path");

// Esta función es la que muestra la página principal del sitio
const index = (req, res) => {
    console.log(__dirname) // Solo para ver en consola dónde estamos parados
    // Manda el archivo index.html que está en la carpeta private
    res.sendFile(path.resolve(__dirname, '../../private/index.html'))
}

// Exportamos la función para poder usarla en las rutas
module.exports = {
    index
}