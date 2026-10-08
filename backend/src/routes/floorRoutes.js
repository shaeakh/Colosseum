import { Router } from 'express';
import { getFloorsOverview, getFloorDetail } from '../controllers/tourController.js';

const router = Router();

router.get('/', getFloorsOverview);
router.get('/:floorId', getFloorDetail);

export default router;
