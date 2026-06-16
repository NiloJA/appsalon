import { Router } from 'express'
import { AuthController } from './auth.controller'
import { body } from 'express-validator'
import { handleInputErrors } from '../middlewares/validation'
import { authMiddleware } from '../middlewares/authMiddleware'


const router = Router()

router.post(
    '/register', 
    body('name').notEmpty().withMessage('EL nombre es requerido'),
    body('email').isEmail().withMessage('No es un email valido'),
    body('password')
        .notEmpty().withMessage('EL password es requerido')
        .isLength({ min: 6}).withMessage('password minimo 6 caracteres'),
    handleInputErrors,
    AuthController.register
)

router.post('/login', AuthController.login)

router.get('/verify/:token', AuthController.verifyAccount)

router.get('/user', authMiddleware, AuthController.user)

export default router