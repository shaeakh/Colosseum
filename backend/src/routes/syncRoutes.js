import { Router } from 'express';
import { getSyncManifest } from '../controllers/tourController.js';

const router = Router();

router.get('/manifest', getSyncManifest);

export default router;
