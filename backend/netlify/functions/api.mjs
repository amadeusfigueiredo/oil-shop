import serverless from 'serverless-http';
import app from '../../server.js';

if (!process.env.JWT_KEY) throw new Error('JWT_KEY is required');

export const handler = serverless(app);
