import { BaseRepository } from './base/BaseRepository.js';
import { Ticket } from '../models/Ticket.js';

export class TicketRepository extends BaseRepository {
  constructor() {
    super(Ticket);
  }

  async findByToken(token) {
    if (!token) return null;
    return this.findOne({ token: token.trim().toUpperCase() });
  }

  async validateAndRedeem(token, deviceId) {
    const cleanToken = token.trim().toUpperCase();
    const ticket = await this.model.findOne({ token: cleanToken });

    if (!ticket) {
      return { isValid: false, reason: 'Ticket token not found.' };
    }

    if (!ticket.isActive) {
      return { isValid: false, reason: 'Ticket has been deactivated.' };
    }

    const now = new Date();
    if (ticket.validUntil && ticket.validUntil < now) {
      return { isValid: false, reason: 'Ticket has expired.' };
    }

    if (ticket.validFrom && ticket.validFrom > now) {
      return { isValid: false, reason: 'Ticket is not yet active.' };
    }

    // Check activation count / device binding
    if (deviceId && !ticket.activatedDevices.includes(deviceId)) {
      if (ticket.currentActivations >= ticket.maxActivations) {
        return {
          isValid: false,
          reason: 'Ticket maximum device activations exceeded.',
        };
      }
      ticket.activatedDevices.push(deviceId);
      ticket.currentActivations += 1;
      await ticket.save();
    }

    return {
      isValid: true,
      token: ticket.token,
      tier: ticket.tier,
      allowedFloorIds: ticket.allowedFloorIds,
      expiresAt: ticket.validUntil.toISOString(),
    };
  }
}

export const ticketRepository = new TicketRepository();
