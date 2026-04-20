import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

// PostgreSQL Configuration
export const Config = {
  dbConfig: {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: String(process.env.DB_PASSWORD || ''), 
    port: Number(process.env.DB_PORT),
  }
};

// Create a connection pool
let globalPool: InstanceType<typeof Pool> | null = null;

const initDatabaseConnection = async () => {
  if (globalPool) {
    console.log('Using existing PostgreSQL connection');
    return globalPool;
  }

  try {
    globalPool = new Pool(Config.dbConfig);

    // Test connection
    await globalPool.query('SELECT 1');

    console.log('Connected to PostgreSQL Database');
    return globalPool;
  } catch (error) {
    console.error('Database Connection Failed!', error);
    throw error;
  }
};

// Get pool
export const getDbPool = (): InstanceType<typeof Pool> => {
  if (!globalPool) {
    throw new Error('Database not connected. Call initDatabaseConnection() first.');
  }
  return globalPool;
};

export default initDatabaseConnection;

