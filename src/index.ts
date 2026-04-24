import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import initDatabaseConnection, { getDbPool } from './database/configDb.js';
import authRoutes from './auth/auth.route.js';
import { logger } from 'hono/logger'
import userRoutes from './users/user.route.js';
import teamRoutes from './teams/team.routes.js';


const app = new Hono()

app.use(logger())
app.get('/', (c) => {
  return c.text('Hello Hono!')
})

// Temporary debug route - remove after fixing
app.get('/debug/tables', async (c) => {
  const db = getDbPool();
  const result = await db.query(`
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public'
    ORDER BY table_name;
  `);
  return c.json(result.rows);
});

// 404 handler
app.notFound((c) => {
  return c.json({
    success: false,
    message: 'Route not found',
    path: c.req.path
  }, 404);
});

//mount routes
app.route('/api', authRoutes);
app.route('/api', userRoutes);
app.route('/api', teamRoutes);

// Initialize database connection before starting the server
initDatabaseConnection()
  .then(() => {
  serve({
    fetch: app.fetch,
    port: 4007,
  }, (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  })
}).catch((error) => {
    console.error('Failed to initialize database connection:', error);
});
