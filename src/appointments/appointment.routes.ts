import { Router } from 'express'
import { AppoinmentController } from './appointment.controller'
import { authMiddleware } from '../middlewares/authMiddleware'


const router = Router()

router.post(
    '/',
    authMiddleware,
     AppoinmentController.createAppointment
    )

export default router