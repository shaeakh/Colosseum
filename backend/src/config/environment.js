import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  corsOrigin: process.env.CORS_ORIGIN || '*',

  // MongoDB
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/colosseum_db',
    dbName: process.env.MONGODB_DB_NAME || 'colosseum_db',
    minPoolSize: parseInt(process.env.MONGODB_MIN_POOL_SIZE, 10) || 5,
    maxPoolSize: parseInt(process.env.MONGODB_MAX_POOL_SIZE, 10) || 20,
  },

  // Cloudinary
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    url: process.env.CLOUDINARY_URL || '',
  },
  mediaStorageDriver: process.env.MEDIA_STORAGE_DRIVER || 'cloudinary',
  localAssetBaseUrl: process.env.LOCAL_ASSET_BASE_URL || 'http://localhost:3000/assets',

  // Authentication (Admin CMS)
  jwt: {
    secret: process.env.JWT_SECRET || 'super_secret_jwt_key_colosseum_2026_change_in_prod',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  admin: {
    defaultEmail: process.env.ADMIN_DEFAULT_EMAIL || 'admin@colosseumtour.it',
    defaultPassword: process.env.ADMIN_DEFAULT_PASSWORD || 'ChangeMeColosseum2026!',
  },

  // Tour sync & versioning
  tourContentVersion: process.env.TOUR_CONTENT_VERSION || '1.0.0',
};
