import { BaseRepository } from './base/BaseRepository.js';
import { Landmark } from '../models/Landmark.js';

export class LandmarkRepository extends BaseRepository {
  constructor() {
    super(Landmark);
  }

  async findActiveOverlays() {
    const raw = await this.model.find({ isPublished: true }).sort({ 'display.zIndex': 1 }).lean();

    return raw.map((lm) => ({
      id: lm.code,
      name: lm.name,
      description: lm.description,
      assetPath: lm.assetPath,
      center: {
        latitude: lm.location?.coordinates?.[1] ?? 0.0,
        longitude: lm.location?.coordinates?.[0] ?? 0.0,
      },
      widthMeters: lm.dimensions?.widthMeters ?? 50.0,
      heightMeters: lm.dimensions?.heightMeters ?? 50.0,
      rotationDegrees: lm.calibration?.rotationDegrees ?? 0.0,
      anchorX: lm.calibration?.anchorX ?? 0.5,
      anchorY: lm.calibration?.anchorY ?? 0.5,
      zIndex: lm.display?.zIndex ?? 1,
      minZoom: lm.display?.minZoom ?? 13.0,
      maxZoom: lm.display?.maxZoom ?? 21.0,
    }));
  }

  async findByCode(code) {
    return this.findOne({ code, isPublished: true });
  }
}

export const landmarkRepository = new LandmarkRepository();
