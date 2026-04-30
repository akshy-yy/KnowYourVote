import { Router } from 'express';
import { getDb } from '../db/database.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    const { level, state, constituency } = req.query;
    let query = "SELECT * FROM election_results";
    const conditions = [];

    if (level) conditions.push(`level = '${level}'`);
    else conditions.push("level = 'national'");

    if (state) conditions.push(`state = '${state}'`);
    if (constituency) conditions.push(`constituency = '${constituency}'`);

    query += " WHERE " + conditions.join(" AND ");
    query += " ORDER BY seats_won DESC";

    const result = db.exec(query);
    if (result.length === 0) return res.json([]);
    const cols = result[0].columns;
    const rows = result[0].values.map(vals => {
      const row = {};
      cols.forEach((col, i) => row[col] = vals[i]);
      return row;
    });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/states', async (req, res) => {
  try {
    const db = await getDb();
    const result = db.exec("SELECT DISTINCT state FROM election_results WHERE level = 'state' AND state != '' ORDER BY state");
    if (result.length === 0) return res.json([]);
    const states = result[0].values.map(v => v[0]);
    res.json(states);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
