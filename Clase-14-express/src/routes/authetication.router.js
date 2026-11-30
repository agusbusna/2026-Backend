import express, { response } from 'express';
import { buscarUsuarioPorEmail, crearUsuario } from '../repository/user.repository.js';
import { validarEmail } from '../utils/validations.utils.js';

const authRouter = express.Router()


authRouter.post('/register',
    async (request, response) => {
        const {nombre, email, password} = request.body
    
        if(!email || !nombre || !password){
            return response.send({
                ok: false,
                message: 'email, nombre y password son valores requeridos'
            })
        }

        if(!validarEmail(email)){
            return response.send({
                ok: false,
                message: "El email no tiene un formato válido"
            })
        }

        const usuarioExistente = await buscarUsuarioPorEmail(email.trim().toLowerCase())
        console.log('usuarioExistente:', usuarioExistente);
        if(usuarioExistente){
                return response.send({
                    ok: false,
                    message: 'Ya existe un usuario asociado a este mail'
                })
        }
        await crearUsuario(nombre, email, password)

        return response.send({
            ok: true,
            message: "El usuario ha sido registrado con éxito"
        })
        }
)


export default authRouter