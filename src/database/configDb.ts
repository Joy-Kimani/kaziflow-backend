import pkg from 'pg';
const { Pool } = pkg;

// PostgreSQL Configuration
export const Config = {
  dbConfig: {
    connectionString: process.env.DATABASE_URL,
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

