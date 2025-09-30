const express = require("express");
const app = express();
const PORT = 3000;

const tasks = [
    "Estudiar Nodejs",
    "Estudiar Express",
    "Estudiar Java",
    "Salir con amigos",
    "Ir a cine",
]

function obtenerTareas() {
    return tasks;
}

function obtenerNumeroTareas() {
    return tasks.length;
}

function eliminarTarea() {
    return tasks.pop()
}

app.get("/", (req, res) => {
    res.send("Bienvenido a mi servidor de tareas")
})

app.get("/tasks", (req, res) => {
    const tareas = obtenerTareas();
    res.send(tareas)
})

app.get("/tasks-number", (req, res) => {
    const numeroTareas = obtenerNumeroTareas();
    res.send(numeroTareas)
})

app.get("/delete-task", (req, res) => {
    const tareaElimanada = eliminarTarea();
    res.send(tareaElimanada)
})

app.get("/nombre", (req, res) => {
    res.send("Luis")
})

app.get("/saludo-opcional", (req, res) => {
    const nombre = req.query.nombre; // Obtenemos el nombre desde la URL
    if (nombre === undefined) {
        res.send("Nombre indefinidio, no te puedo saludar")
    } else {
        res.send(`Hola ${nombre}, bienvenid@ al servidor 😎`)
    }
})

// Ruta con parámetros en la URL (ejemplo: /saludo/Alejo)
app.get("/saludo/:nombre", (req, res) => {
    const nombre = req.params.nombre; // Obtenemos el nombre de la URL
    res.send(`Hola ${nombre}, bienvenid@ al servidor 😎`)
})

app.listen(PORT, () => {
    console.log("Servidor corriendo en el puerto: " + PORT)
})
