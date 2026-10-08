import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';
import { config } from '../config/environment.js';

export class MediaStorageService {
  constructor() {
    this.isCloudinaryConfigured = isCloudinaryConfigured;
  }

  getMediaUrl(assetIdentifier, resourceType = 'image') {
    if (!assetIdentifier) return '';

    // If already an absolute HTTP/HTTPS URL (e.g. from Cloudinary), return as is
    if (assetIdentifier.startsWith('http://') || assetIdentifier.startsWith('https://')) {
      return assetIdentifier;
    }

    // If Cloudinary is configured, format standard Cloudinary CDN URL
    if (this.isCloudinaryConfigured) {
      return cloudinary.url(assetIdentifier, {
        secure: true,
        resource_type: resourceType,
        transformation:
          resourceType === 'image' ? [{ quality: 'auto', fetch_format: 'auto' }] : undefined,
      });
    }

    // Local fallback URL
    return `${config.localAssetBaseUrl}/${assetIdentifier}`;
  }

  async uploadMedia(filePath, options = {}) {
    if (!this.isCloudinaryConfigured) {
      console.warn('Cloudinary not configured. Returning local reference.');
      return {
        url: `${config.localAssetBaseUrl}/${filePath}`,
        publicId: filePath,
        isLocalFallback: true,
      };
    }

    const { folder = 'colosseum', resourceType = 'auto' } = options;
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: resourceType,
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      isLocalFallback: false,
    };
  }
}

export const mediaStorageService = new MediaStorageService();
