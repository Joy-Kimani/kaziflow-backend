import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import initDatabaseConnection from './database/configDb.js';

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

// 404 handler
app.notFound((c) => {
  return c.json({
    success: false,
    message: 'Route not found',
    path: c.req.path
  }, 404);
});


// Initialize database connection before starting the server
initDatabaseConnection()
  .then(() => {
  serve({
    fetch: app.fetch,
    port: 4000
  }, (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  })
}).catch((error) => {
    console.error('Failed to initialize database connection:', error);
});
