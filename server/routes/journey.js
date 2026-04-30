import { Router } from 'express';
import { getDb, saveDb } from '../db/database.js';

const router = Router();

router.get('/:userId', async (req, res) => {
  try {
    const db = await getDb();
    const result = db.exec(`SELECT * FROM journey_progress WHERE user_id = ${req.params.userId} ORDER BY id`);
    if (result.length === 0) {
      return res.json([]);
    }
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

router.put('/:userId', async (req, res) => {
  try {
    const db = await getDb();
    const { step_id, completed } = req.body;
    db.run(
      `UPDATE journey_progress SET completed = ?, completed_at = datetime('now') WHERE user_id = ? AND step_id = ?`,
      [completed ? 1 : 0, req.params.userId, step_id]
    );
    saveDb();
    res.json({ success: true, step_id, completed });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
