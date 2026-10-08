import { ticketService } from '../services/TicketService.js';

export const validateTicketToken = async (req, res, next) => {
  try {
    const { token, deviceId } = req.body;
    const result = await ticketService.validateTicket(token, deviceId);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
