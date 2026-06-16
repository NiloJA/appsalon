import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { generateJWT, uniqueId } from "../utils";
import bcrypt from "bcryptjs";
import { sendEmailVerification } from "./emails/auth-email.service";

export class AuthController {

    static register = async (req: Request, res: Response) => {

        const { token, password, ...rest } = req.body

        try {
            const user = await prisma.user.create({
                data: {
                    ...rest,
                    token: uniqueId(),
                    password: await bcrypt.hash(password, 10)
                }
            })

            const { name, email, token } = user

            sendEmailVerification({ 
                name,
                email,
                token,
            })

            res.status(201).json({ msg: 'El usuario se creo correctamente, revisa tu email' })
        } catch (error: any) {
            if (error.code === 'P2002') return res.status(400).json({ msg: 'Usuario ya existe'})
        }


    }

    static verifyAccount = async (req: Request, res: Response) => {
        const { token } = req.params

        const user = await prisma.user.findFirst({
            where: {token: token?.toString()}
        })

        if (!user) return res.status(401).json({msg: 'Hubo un error, token no valido'})

        try {
            user.verified = true
            user.token = ''
            await prisma.user.update({
                where: {id: user.id},
                data: user
            })
            res.json({ msg: 'Usuario confirmado correctamente'})
        } catch (error) {
            console.log(error)
        }

    }

    static login = async (req: Request, res: Response) => {
        const { email, password } = req.body
        const user = await prisma.user.findUnique({
            where: {email}
        })

        // confirmar que el usuario existe
        if (!user) return res.status(401).json({ msg: 'Usuario no existe'})
        if (!user.verified) return res.status(401).json({ msg: 'tu cuenta no ha sido confirmada aun'})

        // confirmar el password
        const passwordChecked = await bcrypt.compare(password, user.password)
        if (!passwordChecked) return res.status(401).json({ msg: 'password incorrecto'})
            
        const token = generateJWT({id: user.id})

        res.json({ token })
    }

    static user = async (req: Request, res: Response) => {
        const { user } = req
        res.json(user)
    }

}