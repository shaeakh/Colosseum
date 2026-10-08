import mongoose from 'mongoose';

const FloorSchema = new mongoose.Schema(
  {
    floorId: { type: String, required: true, unique: true, index: true }, // e.g. "floor_underground"
    landmarkCode: { type: String, required: true, default: 'colosseum', index: true },
    levelIndex: { type: Number, required: true }, // -1 (underground), 1, 2, 3
    displayName: { type: String, required: true },
    shortName: { type: String, required: true },
    floorNumberLabel: { type: String, required: true },
    semanticLabel: { type: String, default: '' },
    calibration: {
      centerCoordinates: {
        latitude: { type: Number, required: true, default: 41.89021 },
        longitude: { type: Number, required: true, default: 12.492231 },
      },
      defaultZoom: { type: Number, default: 18.6 },
      mapNorthOffsetDegrees: { type: Number, default: -20.0 },
    },
    mapAsset: {
      assetId: { type: String, required: true }, // "underground_map"
      url: { type: String, default: '' },
      cloudinaryPublicId: { type: String, default: '' },
    },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Floor = mongoose.model('Floor', FloorSchema);
