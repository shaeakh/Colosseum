import { landmarkRepository } from '../repositories/LandmarkRepository.js';
import { mediaStorageService } from '../services/MediaStorageService.js';

export const getLandmarks = async (req, res, next) => {
  try {
    const raw = await landmarkRepository.findActiveOverlays();
    const data = raw.map((lm) => ({
      ...lm,
      assetPath: mediaStorageService.getMediaUrl(lm.assetPath, 'image'),
    }));

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    next(err);
  }
};
