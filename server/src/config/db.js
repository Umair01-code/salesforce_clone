import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri = (process.env.MONGO_URI || process.env.MONGODB_URI || '').trim();
  if (!mongoUri) {
    throw new Error('MONGO_URI is missing from server/.env.');
  }

  const dbName = process.env.MONGODB_DB?.trim() || 'salesforce_clone';

  mongoose.set('strictQuery', true);

  await mongoose.connect(mongoUri, {
    dbName,
    serverSelectionTimeoutMS: 10000,
  });

  isConnected = true;
  return mongoose.connection;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    isConnected = false;
  }
}
