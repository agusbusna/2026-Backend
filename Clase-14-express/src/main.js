import connectMongoDB from "./config/mongoDB.config.js";
import express from 'express';
import { crearMembresia } from "./repository/membresias.repository.js";
import { crearMensaje } from "./repository/mensaje.repository.js";
import statusRouter from "./routes/status.router.js";
import productsRouter from "./routes/product.router.js";
import products from "./routes/product.router.js";
import ENVIRONMENT from "./config/environment.config.js";
import authRouter from "./routes/authetication.router.js";

crearMensaje("Hola, primer mensaje", '6afb0f2549fbc6d4738214b1','6afda8c7ad23eb5d36bddae7')
connectMongoDB()

//Se crea la api de express

const app = express()


//Middelware que permite que nuestro servidor de express PUEDA recibir JSON
app.use(express.json())

app.use('/api/status', statusRouter)
app.use('/api/products', productsRouter)
app.use('/api/auth', authRouter)

/* 
Crear una ruta llamada /api/auth
: Trabajara consultas relacionadas a la autentificazion del usuario
    POST /register : body: {email: (debe ser email y debe existir), nombre: (requerido), password: (requerido)}
        1. validar campos del body
        2. validar que el usuario no exista (para eso usar el email) 
        3. Crear el usuario en la db
        4. Finalizar (responder que se creo correctamente)
*/

app.listen(
    ENVIRONMENT.PORT,
    ()=> {
        console.log(`Aplicacion escuchando exitosamente el puerto ${ENVIRONMENT.PORT}`)
    }
)


