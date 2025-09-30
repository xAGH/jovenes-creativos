// API para gestionar tareas en memoria

// Antes de iniciar: debemos instalar express con el comando:
// npm install express

// Importamos el módulo "express" para crear nuestro servidor
const express = require("express");

// Creamos la aplicación principal
const app = express();

// Definimos el puerto donde escuchará el servidor
const PUERTO = 3000;

// Middleware que permite interpretar datos en formato JSON que llegan en las peticiones
app.use(express.json())

// Simulamos una base de datos con un arreglo de tareas
let tareas = [
    {
        id: 1,
        nombre: "Lavar los platos",
        estado: "PENDIENTE"
    },
    {
        id: 2,
        nombre: "Asistir a jóvenes creativos",
        estado: "PENDIENTE"
    },
]

/* 
    RUTAS DEL SERVIDOR
    ------------------
    Aquí definimos los diferentes endpoints para interactuar con nuestro servidor.
*/

// Ruta con query params (ejemplo: /saludo-opcional?nombre=Alejo)

// Obtener todas las tareas
app.get("/tareas", (req, res) => {
    res.status(200).json(tareas)
})

// Obtener una tarea específica por su ID
app.get("/tareas/:id", (req, res) => {
    const id = parseInt(req.params.id); // Convertimos el id de string a número
    const tareasFiltradas = tareas.filter((tarea) => tarea.id === id);

    let status;
    if (tareasFiltradas.length === 0) {
        status = 404; // No encontrada
    } else {
        status = 200; // Encontrada
    }

    res.status(status).json(tareasFiltradas)
})

// Crear una nueva tarea (se envía el nombre y estado en el body)
app.post("/tareas", (req, res) => {
    const body = req.body;
    const id = tareas[tareas.length - 1].id + 1; // Generamos un id autoincremental

    const tarea = {
        id: id,
        nombre: body.nombre,
        estado: body.estado
    }

    tareas.push(tarea) // Guardamos la nueva tarea en el arreglo
    res.status(201).send() // 201 = recurso creado
})

// Eliminar una tarea por su ID
app.delete("/tareas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    // Nos quedamos con todas las tareas menos la que tenga ese id
    tareas = tareas.filter((tarea) => tarea.id !== id);
    res.status(204).send() // 204 = eliminado con éxito, sin contenido
})

app.patch("/tareas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find((tarea) => tarea.id === id);
    const body = req.body;

    if (!tarea) {
        res.status(404).send("La tarea no fue encontrada")
    }

    Object.assign(tarea, body);

    res.status(200).send("Actualizado correctamente")
})

// Iniciamos el servidor
app.listen(PUERTO, () => {
    console.log("Servidor de tareas corriendo en el puerto: " + PUERTO)
})
