// console.log("Hello, World!");
import dotenv from "dotenv";
dotenv.config();

import express from "express";

import productsRouter from "./src/routers/products.router.js"
import authRouter from "./src/routers/auth.router.js"

const app = express();

app.use(express.json());

//middleware  --- en este caso me sirve para atrapar metodo y url de la peticion que hace al serv.
// app.use((req, res, next) => {
//     console.log(req.method, req.url);
//     next();
// });

// app.use(express.json());

//routers
app.get('/', (req, res) => {
    res.send("all products")
});

//routers of folder routers

app.use('/api/products', productsRouter)  //'/api/products' es el prefijo que se reemplaza en el router de products.routers.js
app.use('/api/auth', authRouter)

//middleware for ruotes not found
app.use((req, res) => {
    res.status(404).json({error: "Ruta no encontrada"});
});


//port and listener
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`))