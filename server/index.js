import express from 'express';
import cors from 'cors';
import { getDb, saveDb } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import usersRouter from './routes/users.js';
import journeyRouter from './routes/journey.js';
import simulationRouter from './routes/simulation.js';
import boothsRouter from './routes/booths.js';
import resultsRouter from './routes/results.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

async function init() {
  await getDb();
  await seedDatabase();

  app.use('/api/users', usersRouter);
  app.use('/api/journey', journeyRouter);
  app.use('/api/simulation', simulationRouter);
  app.use('/api/booths', boothsRouter);
  app.use('/api/results', resultsRouter);

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', name: 'KnowYourVote API' });
  });

  app.listen(PORT, () => {
    console.log(`🗳️  KnowYourVote API running on http://localhost:${PORT}`);
  });
}

init().catch(console.error);
