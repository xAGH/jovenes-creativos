const http = require("http")

const server = http.createServer((request, response) => {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });

    if (request.url === "/mesa1") {
        response.end("Mesa 1: entregar hamburguesa")
    }

    else if (request.url === "/mesa2") {
        response.end("Mesa 2: entregar pizza")
    }

    else if (request.url === "/mesa3") {
        response.end("Mesa 3: entregar carne")
    }

    else {
        response.end("Mesa no encontrada")
    }
})

const PORT = 3000;

server.listen(PORT, () => {
    console.log("Restaurante abierto en la calle: " + PORT)
})