import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono();

// This allows your frontend to make requests to the backend
app.use('*', cors({ origin: '*' }));

app.get('/api/health', (c) => {
  return c.json({ status: 'ok', message: 'Hello from the Backend!' });
});

export default app;
