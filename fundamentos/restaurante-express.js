const express = require("express")
const app = express()
const PORT = 3000

app.get("/mesa1", (req, res) => {
    res.send("Mesa 1: entregar hamburguesa")
})

app.get("/mesa2", (req, res) => {
    res.send("Mesa 2: entregar pizza")
})

app.get("/mesa3", (req, res) => {
    res.send("Mesa 3: entregar carne")
})

app.listen(PORT, () => {
    console.log("El restaurante está en la dirección: " + PORT)
})
