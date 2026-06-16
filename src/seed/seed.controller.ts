import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { services } from "./data/service.data";

export class SeedController {

    static seed = async (req: Request, res: Response) => {
        try {
            await prisma.service.deleteMany({});
            await prisma.service.createMany({
                data: services
            })

            res.send('Servicio ejecutado correctamente');
            
        } catch (error) {
            console.log(error);
            res.status(500).send('Hubo un error');
        }
    }
}