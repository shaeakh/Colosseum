import { floorRepository } from '../repositories/FloorRepository.js';
import { viewpointRepository } from '../repositories/ViewpointRepository.js';
import { itineraryRepository } from '../repositories/ItineraryRepository.js';
import { landmarkRepository } from '../repositories/LandmarkRepository.js';
import { tourSyncRepository } from '../repositories/TourSyncRepository.js';
import { mediaStorageService } from './MediaStorageService.js';

export class TourService {
  constructor({
    floorRepo = floorRepository,
    viewpointRepo = viewpointRepository,
    itineraryRepo = itineraryRepository,
    landmarkRepo = landmarkRepository,
    syncRepo = tourSyncRepository,
    mediaService = mediaStorageService,
  } = {}) {
    this.floorRepo = floorRepo;
    this.viewpointRepo = viewpointRepo;
    this.itineraryRepo = itineraryRepo;
    this.landmarkRepo = landmarkRepo;
    this.syncRepo = syncRepo;
    this.mediaService = mediaService;
  }

  async getOfflineTourBundle(languageCode = 'en') {
    const manifest = await this.syncRepo.getCurrentManifest();
    const rawLandmarks = await this.landmarkRepo.findActiveOverlays();

    const landmarks = rawLandmarks.map((lm) => ({
      ...lm,
      assetPath: this.mediaService.getMediaUrl(lm.assetPath, 'image'),
    }));

    const floors = await this.floorRepo.findAll({ isPublished: true }, { levelIndex: 1 });

    const enrichedFloors = await Promise.all(
      floors.map(async (floor) => {
        const rawViewpoints = await this.viewpointRepo.findByFloor(floor.floorId, languageCode);
        const itinerary = await this.itineraryRepo.findByFloor(floor.floorId);

        const viewpoints = rawViewpoints.map((vp) => ({
          ...vp,
          imageAsset: this.mediaService.getMediaUrl(vp.imageAsset, 'image'),
          audioUrl: vp.audioUrl ? this.mediaService.getMediaUrl(vp.audioUrl, 'video') : '',
        }));

        return {
          id: floor.floorId,
          displayName: floor.displayName,
          shortName: floor.shortName,
          floorNumberLabel: floor.floorNumberLabel,
          semanticLabel: floor.semanticLabel,
          center: floor.calibration?.centerCoordinates || {
            latitude: 41.89021,
            longitude: 12.492231,
          },
          defaultZoom: floor.calibration?.defaultZoom || 18.6,
          mapNorthOffsetDegrees: floor.calibration?.mapNorthOffsetDegrees || -20.0,
          mapAsset: floor.mapAsset?.assetId || 'level_1_map',
          mapAssetUrl: this.mediaService.getMediaUrl(floor.mapAsset?.url, 'image'),
          viewpoints,
          itinerary,
        };
      })
    );

    return {
      manifest,
      landmarks,
      floors: enrichedFloors,
      syncedAt: new Date().toISOString(),
    };
  }

  async getFloorsOverview() {
    const floors = await this.floorRepo.findAll({ isPublished: true }, { levelIndex: 1 });
    return Promise.all(
      floors.map(async (f) => {
        const count = await this.viewpointRepo.count({ floorId: f.floorId, isPublished: true });
        return {
          id: f.floorId,
          floorName: f.displayName,
          shortName: f.shortName,
          levelIndex: f.levelIndex,
          viewpointCount: count,
          completedCount: 0,
        };
      })
    );
  }

  async getFloorDetail(floorId, languageCode = 'en') {
    const floor = await this.floorRepo.findByFloorId(floorId);
    if (!floor) return null;

    const viewpoints = await this.viewpointRepo.findByFloor(floorId, languageCode);
    const itinerary = await this.itineraryRepo.findByFloor(floorId);

    return {
      id: floor.floorId,
      displayName: floor.displayName,
      shortName: floor.shortName,
      floorNumberLabel: floor.floorNumberLabel,
      semanticLabel: floor.semanticLabel,
      center: floor.calibration?.centerCoordinates,
      defaultZoom: floor.calibration?.defaultZoom,
      mapNorthOffsetDegrees: floor.calibration?.mapNorthOffsetDegrees,
      mapAsset: floor.mapAsset?.assetId,
      mapAssetUrl: this.mediaService.getMediaUrl(floor.mapAsset?.url, 'image'),
      viewpoints,
      itinerary,
    };
  }
}

export const tourService = new TourService();
