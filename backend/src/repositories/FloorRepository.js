import { BaseRepository } from './base/BaseRepository.js';
import { Floor } from '../models/Floor.js';

export class FloorRepository extends BaseRepository {
  constructor() {
    super(Floor);
  }

  async findByFloorId(floorId) {
    return this.findOne({ floorId, isPublished: true });
  }

  async findByLandmark(landmarkCode = 'colosseum') {
    return this.findAll({ landmarkCode, isPublished: true }, { levelIndex: 1 });
  }
}

export const floorRepository = new FloorRepository();
