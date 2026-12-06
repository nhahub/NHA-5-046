// Vercel Function: the store's mock REST API on the deployed site, at /api/* (vercel.json sends
// every /api/... request here). Same json-server and db.json as `npm run api` on port 3001.
import { readFileSync } from 'node:fs';
import path from 'node:path';

import jsonServer from 'json-server';

// db.json is read once per running instance and kept in memory. New orders and cancellations
// last until Vercel stops the instance (after some idle time); then db.json is read again.
const db = JSON.parse(readFileSync(path.join(process.cwd(), 'db.json'), 'utf8'));

const app = jsonServer.create();
app.use(jsonServer.bodyParser);
// The request still has its /api prefix: json-server's routes start at /products, /orders ...
app.use('/api', jsonServer.router(db));

export default app;
