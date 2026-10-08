import { Router } from 'express';
import { getFloors, getTourOverview } from '../controllers/tourController.js';

const router = Router();

router.get('/overview', getTourOverview);
router.get('/floors', getFloors);

export default router;
