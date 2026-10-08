import { Router } from 'express';
import { getLandmarks } from '../controllers/landmarkController.js';

const router = Router();

router.get('/', getLandmarks);

export default router;
