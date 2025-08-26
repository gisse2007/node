const express = require('express')   
const app = express()                

app.use(express.json())              

const PORT = 3000
// Array de objetos 
let productos = [
    {id:101, nombre:"Torta de chocolate", categoria:"Reposteria", precio: 65000},
    {id:202, nombre:"Pan de queso", categoria:"Panaderia", precio: 20000},
    {id:303, nombre:"Alfajor", categoria:"Reposteria", precio: 5000},
    {id:404, nombre:"Croinssan", categoria:"Panaderia", precio: 7000}
]

app.get("/productos", (req, res) => {
    res.json(productos)
})

app.get("/productos/:id", (req, res) => {
    const items = productos.find(i => i.id === parseInt(req.params.id))
    if (!req.params.id) {
        return res.status(404).send("Objeto no encontrado")
    }
    res.json(productos)
})

app.post("/productos", (req, res) => {
    const {nombre} = req.body   //recibir datos. Desestructuración
    if (!nombre) {
        res.status(404).res.send(req.body)
    } else {
        productos.push(nombre)
        res.status(201), res.send("Creada correctamente")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:3000`)
})

