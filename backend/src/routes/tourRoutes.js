import { Router } from 'express';
import { getTourBundle } from '../controllers/tourController.js';

const router = Router();

// Single network roundtrip full bundle for offline download
router.get('/bundle', getTourBundle);

export default router;
