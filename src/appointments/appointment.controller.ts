import type { Request, Response } from 'express'

export class AppoinmentController {
    
    static createAppointment = async(req: Request, res: Response) => {

        const appointment = req.body
        appointment.user = req.user!.id

        try {
            await prisma
            
        } catch (error) {
            console.log(error)
        }
    }
}