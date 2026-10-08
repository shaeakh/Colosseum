import { Router } from 'express';
import { validateTicketToken } from '../controllers/ticketController.js';

const router = Router();

router.post('/validate', validateTicketToken);

export default router;
