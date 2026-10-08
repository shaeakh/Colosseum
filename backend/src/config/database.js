import mongoose from 'mongoose';
import { config } from './environment.js';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongodb.uri, {
      dbName: config.mongodb.dbName,
      minPoolSize: config.mongodb.minPoolSize,
      maxPoolSize: config.mongodb.maxPoolSize,
      serverSelectionTimeoutMS: 5000,
    });

    console.log(
      `🍃 MongoDB Connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`
    );

    mongoose.connection.on('error', (err) => {
      console.error('🍃 MongoDB Connection Error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('🍃 MongoDB Disconnected');
    });

    return conn;
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    throw error;
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('🍃 MongoDB connection closed.');
  } catch (error) {
    console.error('❌ Error disconnecting MongoDB:', error);
  }
};
