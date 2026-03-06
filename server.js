require('dotenv').config();
const express = require('express');
const app = express();
const uploadRouter = require('./upload');
app.use(express.json());

// Health check — ADD THIS
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// GET /users - fetch from RDS
app.get('/users', async (req, res) => {
  try {
    const pool = require('./db');
    const [rows] = await pool.query('SELECT * FROM users');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /users - insert into RDS
app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email required' });
  }
  try {
    const pool = require('./db');
    const [result] = await pool.query(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email]
    );
    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});
app.use('/upload', uploadRouter);
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server on port ${process.env.PORT || 3000}`);
});
