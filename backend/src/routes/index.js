import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import tourRoutes from './tourRoutes.js';
import floorRoutes from './floorRoutes.js';
import landmarkRoutes from './landmarkRoutes.js';
import ticketRoutes from './ticketRoutes.js';
import languageRoutes from './languageRoutes.js';
import syncRoutes from './syncRoutes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/tours', tourRoutes);
router.use('/floors', floorRoutes);
router.use('/landmarks', landmarkRoutes);
router.use('/tickets', ticketRoutes);
router.use('/languages', languageRoutes);
router.use('/sync', syncRoutes);

export default router;
