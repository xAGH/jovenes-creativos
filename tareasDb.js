// API para gestionar tareas con base de datos mongo.

// Antes de iniciar: debemos instalar express con el comando:
// npm install express mongoose

// Importamos el módulo "express" para crear nuestro servidor
const express = require("express");
// Importamos el módulo "mongoose" para conectar nuestro servidor a la base de datos
const mongoose = require("mongoose");

const MONGODB_URI =
    "mongodb+srv://jacobogarcesoquendo:aFJzVMGN3o7fA38A@cluster0.mqwbn.mongodb.net/alejo";

// Creamos la aplicación principal
const app = express();

// Definimos el puerto donde escuchará el servidor
const PUERTO = 3000;

// Middleware que permite interpretar datos en formato JSON que llegan en las peticiones
app.use(express.json());

const conectarDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Conectado a MongoDB correctamente");
    } catch (error) {
        console.error("Error conectando a MongoDB: ", error.message);
    }
};

const Tarea = require("./models/Tarea");

/* 
    RUTAS DEL SERVIDOR
    ------------------
    Aquí definimos los diferentes endpoints para interactuar con nuestro servidor.
*/

// Obtener todas las tareas
app.get("/tareas", async (req, res, next) => {
    try {
        const tareas = await Tarea.find();
        res.status(200).json(tareas);
    } catch (error) {
        next(error);
    }
});

// Obtener una tarea específica por su ID
app.get("/tareas/:id", async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "ID no es válido" });
        }

        const tarea = await Tarea.findById();

        if (!tarea) {
            return res.status(404).json({
                error: "La tarea no fue encontrada",
            });
        }

        return res.status(200).json(tarea);
    } catch (error) {
        next(error);
    }
});

// Crear una nueva tarea (se envía el nombre y estado en el body)
app.post("/tareas", async (req, res, next) => {
    try {
        const tarea = await Tarea.create(req.body);
        const tareaGuardada = await tarea.save();
        res.status(201).json(tareaGuardada); // 201 = recurso creado
    } catch (error) {
        next(error);
    }
});

// Eliminar una tarea por su ID
app.delete("/tareas/:id", async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "ID no es válido" });
        }

        const tareaEliminada = await Tarea.findByIdAndDelete(id);

        if (!tareaEliminada) {
            return res
                .status(404)
                .json({ error: "La tarea no fue encontrada" });
        }

        res.status(204).send(); // 204 = eliminado con éxito, sin contenido
    } catch (error) {
        next(error);
    }
});

app.patch("/tareas/:id", async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "ID no es válido" });
        }

        const tarea = await Tarea.findByIdAndUpdate(id, req.body, {
            runValidators: true,
            new: false,
        });

        if (!tarea) {
            return res
                .status(404)
                .json({ error: "La tarea no fue encontrada" });
        }

        res.status(200).json(tarea);
    } catch (error) {
        next(error);
    }
});

// Middleware de validación por medio del modelo
app.use((error, req, res, next) => {
    if (error.name === "ValidationError") {
        const errors = Object.values(error.errors).map((err) => err.message);
        return res.status(400).json({ error: errors });
    }

    res.status(500).json({ error: "Error inesperado en el servidor" });
});

// Iniciamos el servidor
app.listen(PUERTO, () => {
    conectarDB();
    console.log("Servidor de tareas corriendo en el puerto: " + PUERTO);
});
