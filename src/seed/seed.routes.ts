import { Router } from 'express';
import { SeedController } from './seed.controller';


const router = Router();

router.get('/', SeedController.seed);

export default router;