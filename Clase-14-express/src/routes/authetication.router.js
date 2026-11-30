import express, { response } from 'express';
import { buscarUsuarioPorEmail, crearUsuario } from '../repository/user.repository.js';
import { validarEmail, validarStringRequerido } from '../utils/validations.utils.js';

const authRouter = express.Router()


authRouter.post('/register',
    async (request, response) => {
    try{
        
        const {nombre, email, password} = request.body
        
        //Validar campos del body
        if(!validarStringRequerido(email)){
            return response.status(400).send({
                ok: false,
                message: 'email es un valor requerido'
            })
        }
        
        if(!validarEmail(email)){
            return response.send({
                ok: false,
                message: "El email no tiene un formato válido"
            })
        }
        
        if (!validarStringRequerido(nombre)){
            return response.status(400).send({
                ok: false,
                message: 'nombre es un valor requerido'
            })
        }
        
        if (!validarStringRequerido(password)){
            return response.status(400).send({
                ok: false,
                message: 'password es un valor requerido'
            })
        }
        //Constatar que no existe un Usuario con ese email
        const usuarioExistente = await buscarUsuarioPorEmail(email.trim().toLowerCase())
        console.log('usuarioExistente:', usuarioExistente);
        if(usuarioExistente){
            return response.send({
                ok: false,
                message: 'Ya existe un usuario asociado a este mail'
            })
        }
        
        const usuarioCreado =await crearUsuario(nombre, email, password)
        
        return response.send({
            ok: true,
            message: "El usuario ha sido registrado con éxito",
            data: {
                uster_created: {
                    id: usuarioCreado._id,
                    nombre: usuarioCreado.nombre,
                    email: usuarioCreado.email
                }
            }
        })
    } catch (error){
        console.log("ERROR AL REGISTRAR USUARIO", error)
        return response.status(500).json({
            ok: false,
            message: "Error interno del servidor",
            error: error.message
        })
    }
})


export default authRouter