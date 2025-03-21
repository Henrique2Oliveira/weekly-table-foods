import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI as string;

if (!MONGO_URI) {
  throw new Error("MONGO_URI is not defined in environment variables");
}

interface MongooseConnection {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseGlobal: MongooseConnection | undefined;
}

// Use a global variable to maintain a single connection
const cached: MongooseConnection = global.mongooseGlobal || { conn: null, promise: null };

const connectDB = async (): Promise<typeof mongoose> => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI, {
      bufferCommands: false, // Disables Mongoose buffering
    });
  }

  cached.conn = await cached.promise;
  global.mongooseGlobal = cached; // Save connection to global scope

  return cached.conn;
};

export default connectDB;
