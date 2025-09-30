const mongoose = require("mongoose");

const tareaSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: [true, "El nombre de la tarea es requerido"],
            trim: true,
            minLength: [4, "El nombre requiere como mínimo 4 caracteres."],
            maxLength: [30, "El nombre requiere como mínimo 30 caracteres."],
        },
        estado: {
            type: String,
            required: [true, "El estado es requerido"],
            enum: {
                values: ["PENDIENTE", "EN PROCESO", "FINALIZADO"],
                message: "El estado es inválido"
            }
        }
    }
)

module.exports = mongoose.model("Tarea", tareaSchema)