import { Router } from 'express';
import { getDb, saveDb } from '../db/database.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const db = await getDb();
    const { name, age, state, registration_status } = req.body;
    db.run(
      "INSERT INTO users (name, age, state, registration_status) VALUES (?, ?, ?, ?)",
      [name || '', age, state, registration_status]
    );
    const result = db.exec("SELECT last_insert_rowid() as id");
    const userId = result[0].values[0][0];

    const steps = ['register', 'verify', 'voter_list', 'polling_day', 'counting', 'results'];
    const insertStep = db.prepare(
      "INSERT INTO journey_progress (user_id, step_id, completed) VALUES (?, ?, ?)"
    );

    for (let i = 0; i < steps.length; i++) {
      let completed = 0;
      if (registration_status === 'registered') {
        if (i <= 2) completed = 1; // First 3 steps done
      } else if (registration_status === 'applied') {
        if (i === 0) completed = 1; // Only registration done
      }
      insertStep.run([userId, steps[i], completed]);
    }
    insertStep.free();

    saveDb();
    res.json({ id: userId, name, age, state, registration_status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const result = db.exec(`SELECT * FROM users WHERE id = ${req.params.id}`);
    if (result.length === 0 || result[0].values.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    const cols = result[0].columns;
    const vals = result[0].values[0];
    const user = {};
    cols.forEach((col, i) => user[col] = vals[i]);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const { name, age, state, registration_status } = req.body;
    db.run(
      `UPDATE users SET name = ?, age = ?, state = ?, registration_status = ? WHERE id = ?`,
      [name, age, state, registration_status, req.params.id]
    );
    saveDb();
    res.json({ id: Number(req.params.id), name, age, state, registration_status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
