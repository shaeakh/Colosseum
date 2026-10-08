import { tourService } from '../services/TourService.js';
import { tourSyncRepository } from '../repositories/TourSyncRepository.js';

export const getTourBundle = async (req, res, next) => {
  try {
    const languageCode = req.query.lang || req.query.language || 'en';
    const bundle = await tourService.getOfflineTourBundle(languageCode);
    res.status(200).json({
      success: true,
      data: bundle,
    });
  } catch (err) {
    next(err);
  }
};

export const getSyncManifest = async (req, res, next) => {
  try {
    const manifest = await tourSyncRepository.getCurrentManifest();
    res.status(200).json({
      success: true,
      data: manifest,
    });
  } catch (err) {
    next(err);
  }
};

export const getFloorsOverview = async (req, res, next) => {
  try {
    const floors = await tourService.getFloorsOverview();
    res.status(200).json({
      success: true,
      data: floors,
    });
  } catch (err) {
    next(err);
  }
};

export const getFloorDetail = async (req, res, next) => {
  try {
    const { floorId } = req.params;
    const languageCode = req.query.lang || req.query.language || 'en';
    const floor = await tourService.getFloorDetail(floorId, languageCode);

    if (!floor) {
      return res.status(404).json({
        success: false,
        message: `Floor '${floorId}' not found.`,
      });
    }

    res.status(200).json({
      success: true,
      data: floor,
    });
  } catch (err) {
    next(err);
  }
};
