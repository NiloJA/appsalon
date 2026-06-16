import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma';


export class ServiceController {


    static getAllServices = async (req: Request, res: Response) => {
        const services = await prisma.service.findMany();
        res.json(services);
    }

    static getServiceById = async (req: Request, res: Response) => {

        const { id } = req.params;

        const service = await prisma.service.findFirst({
            where: { id: id?.toString() }
        })

        if (!service) return res.status(404).json({ error: 'servicio no encontrado' });

        res.json(service);
    }

    static addService = async (req: Request, res: Response) => {
        try {

            await prisma.service.create({
                data: req.body
            })

            res.status(201).send('Servico creado');

        } catch (error) {
            console.log(error);
            res.status(500).json({ error: 'there is an error' });
        }
    }

    static updateService = async (req: Request, res: Response) => {

        const { id } = req.params;

        const service = await prisma.service.findFirst({
            where: { id: id?.toString() }
        })

        if (!service) return res.status(404).json({ error: 'servicio no encontrado' });

        await prisma.service.update({
            where: { id: id?.toString() },
            data: req.body
        })

        res.send('Servicio actualizado');
    }

    static deleteService = async (req: Request, res: Response) => {

        const { id } = req.params;

        const service = await prisma.service.findFirst({
            where: { id: id?.toString() }
        })

        if (!service) return res.status(404).json({ error: 'servicio no encontrado' });

        await prisma.service.delete({
            where: { id: id?.toString() }
        });

        res.send('Servicio eliminado');
    }

}