import crypto from 'node:crypto';
import { BaseRepository } from './base/BaseRepository.js';
import { TourSyncManifest } from '../models/TourSyncManifest.js';

export class TourSyncRepository extends BaseRepository {
  constructor() {
    super(TourSyncManifest);
  }

  async getCurrentManifest() {
    let manifest = await this.findOne({ isCurrent: true });
    if (!manifest) {
      // Fallback default manifest if none yet created
      manifest = {
        packageVersion: '1.0.0',
        contentHash: crypto.createHash('md5').update('colosseum_default_v1').digest('hex'),
        publishedAt: new Date().toISOString(),
        totalFloors: 4,
        totalViewpoints: 28,
        totalLandmarks: 5,
        supportedLanguages: ['en', 'it', 'fr', 'de', 'es'],
      };
    }
    return manifest;
  }
}

export const tourSyncRepository = new TourSyncRepository();
