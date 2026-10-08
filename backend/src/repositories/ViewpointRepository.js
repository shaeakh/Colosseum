import { BaseRepository } from './base/BaseRepository.js';
import { Viewpoint } from '../models/Viewpoint.js';

export class ViewpointRepository extends BaseRepository {
  constructor() {
    super(Viewpoint);
  }

  async findByFloor(floorId, languageCode = 'en') {
    const raw = await this.model.find({ floorId, isPublished: true }).sort({ order: 1 }).lean();

    return raw.map((vp) => this.resolveLanguage(vp, languageCode));
  }

  async findByViewpointId(viewpointId, languageCode = 'en') {
    const raw = await this.model.findOne({ viewpointId, isPublished: true }).lean();
    if (!raw) return null;
    return this.resolveLanguage(raw, languageCode);
  }

  async findNearby(longitude, latitude, maxDistanceMeters = 10, languageCode = 'en') {
    const raw = await this.model
      .find({
        isPublished: true,
        location: {
          $near: {
            $geometry: { type: 'Point', coordinates: [longitude, latitude] },
            $maxDistance: maxDistanceMeters,
          },
        },
      })
      .lean();

    return raw.map((vp) => this.resolveLanguage(vp, languageCode));
  }

  resolveLanguage(vp, languageCode = 'en') {
    const translations = vp.translations || {};
    // Extract localized content or fallback to 'en'
    let localized = null;
    if (translations instanceof Map) {
      localized =
        translations.get(languageCode) ||
        translations.get('en') ||
        translations.values().next().value;
    } else if (typeof translations === 'object') {
      localized = translations[languageCode] || translations.en || Object.values(translations)[0];
    }

    const {
      title = '',
      description = '',
      audioUrl = '',
      audioDuration = '3 min',
    } = localized || {};

    return {
      id: vp.viewpointId,
      floorId: vp.floorId,
      title,
      order: vp.order,
      normalizedX: vp.canvasCoordinates?.normalizedX ?? 0.5,
      normalizedY: vp.canvasCoordinates?.normalizedY ?? 0.5,
      latitude: vp.location?.coordinates?.[1] ?? null,
      longitude: vp.location?.coordinates?.[0] ?? null,
      imageAsset: vp.image?.url || '',
      audioUrl,
      audioDuration,
      isVisited: false,
      description,
      triggerRadiusMeters: vp.navigation?.triggerRadiusMeters ?? 4.0,
      targetGazeHeadingDegrees: vp.navigation?.targetGazeHeadingDegrees ?? null,
    };
  }
}

export const viewpointRepository = new ViewpointRepository();
