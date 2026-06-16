import { Router } from 'express';
import { ServiceController } from './service.controller';
import { body, param } from 'express-validator';
import { handleInputErrors } from '../middlewares/validation';

const router = Router();

router.get('/', ServiceController.getAllServices);

router.get('/:id',
    param('id').isUUID().withMessage('No es un id valido'),
    handleInputErrors,
    ServiceController.getServiceById);

router.put('/:id',
    param('id').isUUID().withMessage('No es un id valido'),
    handleInputErrors,
    ServiceController.updateService);

router.delete('/:id',
    param('id').isUUID().withMessage('No es un id valido'),
    handleInputErrors,
    ServiceController.deleteService);

router.post('/',
    body('name').notEmpty().withMessage('El nombre es requerido'),
    body('price').notEmpty().withMessage('El precio es requerido'),
    handleInputErrors,
    ServiceController.addService);


export default router;