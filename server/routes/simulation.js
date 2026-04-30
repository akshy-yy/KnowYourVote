import { Router } from 'express';
import { getDb, saveDb } from '../db/database.js';

const router = Router();

router.post('/:userId', async (req, res) => {
  try {
    const db = await getDb();
    const { completed, party_voted } = req.body;
    db.run(
      "INSERT INTO simulation_attempts (user_id, completed, party_voted) VALUES (?, ?, ?)",
      [req.params.userId, completed ? 1 : 0, party_voted || '']
    );
    saveDb();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:userId', async (req, res) => {
  try {
    const db = await getDb();
    const result = db.exec(`SELECT * FROM simulation_attempts WHERE user_id = ${req.params.userId} ORDER BY completed_at DESC`);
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

export default router;
