
import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'
import { prisma } from "../lib/prisma";
import type { TokenPayload } from "../utils";
// import type { User } from "../../generated/prisma/client";

interface User{
    name: string;
    id: string;
    email: string;
    admin: boolean;
}

declare global {
    namespace Express {
        interface Request {
            user?: User
        }
    }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {

    if (!req.headers.authorization) {
        return res.status(403).json({ msg: 'Token no valido o inexistente' })
    }

    try {
        const token = req.headers.authorization?.split(' ')[1]
        const decoded = jwt.verify(token!, process.env.SECRET_KEY!) as TokenPayload
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: { id: true, name: true, email: true, admin: true }
        })

        if (!user) {
            return res.status(404).json({
                msg: 'Usuario no encontrado'
            })
        }

        req.user = user

        next()
    } catch (error) {
        res.status(403).json({ msg: 'Token no valido' })
    }
}