import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

// PostgreSQL Configuration
const dbConfig: pkg.PoolConfig = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD ?? '',
  port: Number(process.env.DB_PORT),
};

// Connection pool singleton
let globalPool: pkg.Pool | null = null;

const initDatabaseConnection = async (): Promise<pkg.Pool> => {
  if (globalPool) {
    console.log('Using existing PostgreSQL connection pool');
    return globalPool;
  }

  try {
    globalPool = new Pool(dbConfig);

    // Verify the connection is actually reachable
    const client = await globalPool.connect();
    client.release();

    console.log('Connected to PostgreSQL database');
    return globalPool;
  } catch (error) {
    console.error('Database connection failed:', error);
    globalPool = null; // Reset so a retry is possible
    throw error;
  }
};

// Get the active pool (throws if not yet initialised)
export const getDbPool = (): pkg.Pool => {
  if (!globalPool) {
    throw new Error(
      'Database not initialised. Call initDatabaseConnection() first.'
    );
  }
  return globalPool;
};

// Gracefully close the pool (useful in tests or on shutdown)
export const closeDatabaseConnection = async (): Promise<void> => {
  if (globalPool) {
    await globalPool.end();
    globalPool = null;
    console.log('PostgreSQL connection pool closed');
  }
};

export { dbConfig };
export default initDatabaseConnection;

