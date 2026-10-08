import { ticketRepository } from '../repositories/TicketRepository.js';

export class TicketService {
  constructor(ticketRepo = ticketRepository) {
    this.ticketRepo = ticketRepo;
  }

  async validateTicket(token, deviceId = null) {
    if (!token || typeof token !== 'string') {
      return { success: false, message: 'Ticket token is required.' };
    }

    const result = await this.ticketRepo.validateAndRedeem(token, deviceId);
    if (!result.isValid) {
      return { success: false, message: result.reason || 'Invalid ticket token.' };
    }

    return {
      success: true,
      message: 'Token validated successfully.',
      data: result,
    };
  }
}

export const ticketService = new TicketService();
