/* 
Leer las variabels de entorno, guardarlas y exportarlas para todo el proyecto
*/


//(npm install dotenv)
import dotenv from 'dotenv'

//Leer las variables de entorno y se cargan en process.env

dotenv.configDotenv()


//Guardamos en un objeto comun los varoles de las variables de entorno
const ENVIRONMENT ={
    MONGO_DB_URL: process.env.MONGO_DB_URL,
    MONGO_DB_NAME:process.env.MONGO_DB_NAME,
    PORT: process.env.PORT
}

export default ENVIRONMENT