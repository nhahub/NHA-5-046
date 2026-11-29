import axios from 'axios';

// One axios instance for the whole store. It talks to the mock REST API (json-server, db.json).
// The address comes from .env (VITE_API_URL), so a real backend only changes that line.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
  timeout: 10000,
  // json-server reads repeated keys (?id=a&id=b), not axios' default id[]=a&id[]=b.
  paramsSerializer: { indexes: null },
});

export default api;
