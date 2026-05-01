import express from 'express';
import cors from 'cors';
import pool from './db.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors()); // enable all cors, can switch to per route later.


app.get('/contacts', async (req, res) => {
  try {
    console.log('Received request for /contacts');
    const [rows] = await pool.query('SELECT * FROM contacts');
    console.log('Database query result:', rows);
    if (Array.isArray(rows)) {
      res.json({ message: 'contacts', data: rows });
    } else {
      res.status(500).json({ error: 'No data returned from database' });
    }
  } catch (err: Error | unknown) {
    if (err instanceof Error) {
      console.log('Database error:', err);
      res.status(500).json({ error: 'Database error', details: err.message });
    } else {
      res.status(500).json({ error: 'Unknown error' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});