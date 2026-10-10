import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { connectDB, disconnectDB } from '../config/database.js';
import {
  Floor,
  Viewpoint,
  ItinerarySegment,
  Landmark,
  Language,
  Ticket,
  TourSyncManifest,
} from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const seedDatabase = async ({ disconnectOnComplete = true, shouldConnect = true } = {}) => {
  console.log('🌱 Starting MongoDB database seeding...');
  if (shouldConnect) {
    await connectDB();
  }

  const seedFilePath = path.join(__dirname, '../data/seed/colosseum_mvp_seed.json');
  if (!fs.existsSync(seedFilePath)) {
    throw new Error(`Seed file not found: ${seedFilePath}`);
  }

  const seedData = JSON.parse(fs.readFileSync(seedFilePath, 'utf-8'));

  // 1. Clear existing collections
  console.log('🧹 Purging existing collections...');
  await Promise.all([
    Floor.deleteMany({}),
    Viewpoint.deleteMany({}),
    ItinerarySegment.deleteMany({}),
    Landmark.deleteMany({}),
    Language.deleteMany({}),
    Ticket.deleteMany({}),
    TourSyncManifest.deleteMany({}),
  ]);

  // 2. Insert Landmarks
  console.log(`🏛️ Seeding ${seedData.landmarks.length} landmarks...`);
  const landmarkDocs = seedData.landmarks.map((lm) => ({
    code: lm.code,
    name: lm.name,
    description: lm.name,
    assetPath: lm.assetPath,
    location: {
      type: 'Point',
      coordinates: [lm.center.longitude, lm.center.latitude],
    },
    dimensions: lm.dimensions,
    calibration: lm.calibration,
    display: lm.display,
    isPublished: true,
  }));
  await Landmark.insertMany(landmarkDocs);

  // 3. Insert Floors
  console.log(`🏢 Seeding ${seedData.floors.length} floors...`);
  await Floor.insertMany(seedData.floors);

  // 4. Insert Viewpoints
  console.log(`📍 Seeding ${seedData.viewpoints.length} viewpoints...`);
  const viewpointDocs = seedData.viewpoints.map((vp) => ({
    viewpointId: vp.id,
    floorId: vp.floorId,
    order: vp.order,
    canvasCoordinates: {
      normalizedX: vp.normalizedX,
      normalizedY: vp.normalizedY,
    },
    location: {
      type: 'Point',
      coordinates: [vp.longitude, vp.latitude],
    },
    navigation: {
      triggerRadiusMeters: vp.triggerRadiusMeters || 4.0,
      targetGazeHeadingDegrees: null,
    },
    translations: {
      en: {
        title: vp.title,
        description: vp.description,
        audioUrl: '',
        audioDuration: vp.audioDuration || '3 min',
      },
    },
    image: {
      url: vp.imageAsset,
      assetName: vp.imageAsset,
    },
    isPublished: true,
  }));
  await Viewpoint.insertMany(viewpointDocs);

  // 5. Insert Itinerary Segments
  console.log(`🗺️ Seeding ${seedData.itineraries.length} itinerary segments...`);
  await ItinerarySegment.insertMany(seedData.itineraries);

  // 6. Insert Languages
  console.log(`🌐 Seeding ${seedData.languages.length} languages...`);
  await Language.insertMany(seedData.languages);

  // 7. Insert Tickets
  console.log(`🎟️ Seeding ${seedData.tickets.length} demo tickets...`);
  await Ticket.insertMany(seedData.tickets);

  // 8. Create Initial TourSyncManifest
  const contentHash = crypto.createHash('sha256').update(JSON.stringify(seedData)).digest('hex');

  const manifest = {
    packageVersion: '1.0.0',
    contentHash,
    publishedAt: new Date(),
    totalFloors: seedData.floors.length,
    totalViewpoints: seedData.viewpoints.length,
    totalLandmarks: seedData.landmarks.length,
    supportedLanguages: seedData.languages.map((l) => l.code),
    isCurrent: true,
  };
  await TourSyncManifest.create(manifest);

  console.log('✅ MongoDB database seeding completed successfully!');
  console.log(`   - 🏛️ Landmarks: ${landmarkDocs.length}`);
  console.log(`   - 🏢 Floors: ${seedData.floors.length}`);
  console.log(`   - 📍 Viewpoints: ${viewpointDocs.length}`);
  console.log(`   - 🗺️ Itinerary Segments: ${seedData.itineraries.length}`);
  console.log(`   - 🌐 Languages: ${seedData.languages.length}`);
  console.log(`   - 🎟️ Tickets: ${seedData.tickets.length}`);
  console.log(
    `   - 📦 Sync Manifest: v${manifest.packageVersion} (${contentHash.substring(0, 10)}...)`
  );

  if (disconnectOnComplete) {
    await disconnectDB();
  }
};

export const autoSeedIfEmpty = async () => {
  const floorCount = await Floor.countDocuments();
  if (floorCount === 0) {
    console.log('🌱 Database is empty. Running initial auto-seed...');
    await seedDatabase({ disconnectOnComplete: false, shouldConnect: false });
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Seeding failed:', err);
      process.exit(1);
    });
}
