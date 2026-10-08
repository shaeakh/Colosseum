import { BaseRepository } from './base/BaseRepository.js';
import { ItinerarySegment } from '../models/ItinerarySegment.js';

export class ItineraryRepository extends BaseRepository {
  constructor() {
    super(ItinerarySegment);
  }

  async findByFloor(floorId) {
    const segments = await this.findAll({ floorId, isPublished: true });
    return segments.map((seg) => ({
      fromId: seg.fromId,
      toId: seg.toId,
      points: (seg.points || []).map((p) => ({ dx: p.x, dy: p.y })),
      distanceMeters: seg.distanceMeters,
      walkingDurationSeconds: seg.walkingDurationSeconds,
      instruction: seg.instruction,
      isCompleted: false,
      isActive: false,
    }));
  }
}

export const itineraryRepository = new ItineraryRepository();
