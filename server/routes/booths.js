import { Router } from 'express';
import { getDb } from '../db/database.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    const { city, state } = req.query;
    let query = "SELECT * FROM polling_booths";
    const conditions = [];
    if (city) conditions.push(`city = '${city}'`);
    if (state) conditions.push(`state = '${state}'`);
    if (conditions.length > 0) query += " WHERE " + conditions.join(" AND ");
    query += " ORDER BY city, name";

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

router.get('/cities', async (req, res) => {
  try {
    const db = await getDb();
    const result = db.exec("SELECT city, state, COUNT(*) as booth_count FROM polling_booths GROUP BY city ORDER BY city");
    if (result.length === 0) return res.json([]);
    const rows = result[0].values.map(v => ({ city: v[0], state: v[1], booth_count: v[2] }));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
