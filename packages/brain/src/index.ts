import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';

import enrichmentRouter from './routes/enrich';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000'
}));
app.use(express.json());

// Routes
app.use('/api', enrichmentRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Brain server listening at http://localhost:${port}`);
});
