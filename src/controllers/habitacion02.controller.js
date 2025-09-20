// Acá tenemos una lista de habitaciones, como si fuera una mini base de datos temporal
const habitaciones = [
    { id: 1, noHabitacion: 'VIP' },
    { id: 2, noHabitacion: 'Suite' },
    { id: 3, noHabitacion: 'Común' }
];

// Esta función muestra todas las habitaciones (la página principal de habitaciones)
const index = (req, res) => {
    res.render('habitaciones/index02',{ habitaciones });
}

// Esta función muestra los detalles de una habitación específica
const show = (req, res) => {
    const {id} = req.params;
    // Busca la habitación que tenga el id que viene en la URL
    const habitacion = habitaciones.find(habitaciones => habitaciones.id === parseInt(id));
    if (!habitacion){
        // Si no existe, manda un error 404
        res.status(404).send('Habitación no encontrada');
    } else {
        // Si la encuentra, muestra la info de esa habitación
        res.render('habitaciones/show02', { habitacion });
    }
}

// Esta función solo muestra el formulario para crear una nueva habitación
const create = (req, res) => {
    res.render('habitaciones/create02');
}

// Esta función guarda la nueva habitación que se mandó desde el formulario
const store =(req,res) => {
    const{ noHabitacion } = req.body;
    const nuevaHabitacion = {
        id: habitaciones.length + 1, // Le pone un id nuevo sumando 1 al total
        noHabitacion
    };
    habitaciones.push(nuevaHabitacion); // Agrega la nueva habitación a la lista
    res.redirect('/habitaciones'); // Redirige a la lista de habitaciones
}

// Exporta todas las funciones para usarlas en las rutas
module.exports = {
    index,
    show,
    create,
    store
}