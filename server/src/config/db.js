const mongoose = require('mongoose');

async function connectDB() {
  let mongoUri = process.env.MONGODB_URI;



  if (!mongoUri) {
    throw new Error('MONGODB_URI is missing. Add it to server/.env.');
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (error) {
    console.log(`Failed to connect to configured MongoDB (${error.message}).`);
    console.log('Starting in-memory fallback database...');

    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();

    await mongoose.connect(mongoUri);
    console.log(`In-memory MongoDB connected successfully to ${mongoUri}`);
  }
}

module.exports = connectDB;
