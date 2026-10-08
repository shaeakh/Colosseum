import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import tourRoutes from './tourRoutes.js';
import ticketRoutes from './ticketRoutes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/tours', tourRoutes);
router.use('/tickets', ticketRoutes);

export default router;
