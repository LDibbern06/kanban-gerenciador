import mongoose from 'mongoose';

// Reuse the connection in development to avoid creating multiple connections
// when Next.js hot reloads modules.
const globalWithMongoose = globalThis;

async function dbConnect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('❌ MONGODB_URI não definida. Crie um .env.local a partir de .env.example');

  if (globalWithMongoose._mongoose?.conn) {
    return globalWithMongoose._mongoose.conn;
  }

  try {
    const conn = await mongoose.connect(uri);
    globalWithMongoose._mongoose = { conn: mongoose.connection };
    console.log('✅ Conectado ao MongoDB');
    return mongoose.connection;
  } catch (err) {
    console.error('❌ Erro conectando ao MongoDB:', err);
    throw err;
  }
}

export default dbConnect;
