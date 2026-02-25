const mongoose = require('mongoose');

// If the database is unavailable, avoid hanging requests waiting for a connection.
mongoose.set('bufferCommands', false);

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    // eslint-disable-next-line no-console
    console.warn('[db] MONGO_URI is not set. Starting API without a database connection.');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri);
    // eslint-disable-next-line no-console
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`[db] MongoDB connection failed: ${error instanceof Error ? error.message : String(error)}`);
    // Do not exit the process; allow the API to run (routes may return errors).
    return false;
  }
};

module.exports = connectDB;