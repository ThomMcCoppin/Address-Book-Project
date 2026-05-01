import express from 'express';
import cors from 'cors';
import pool from './db.js';

const app = express();
const PORT = process.env.PORT || 3000;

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

app.post('/contacts', async (req, res) => {
  try {
    const { FirstName, LastName, Street, City, State, Zip } = req.body;
    const [result] = await pool.query(
      'INSERT INTO contacts (first_name, last_name, street, city, state, zip) VALUES (?, ?, ?, ?, ?, ?)',
      [FirstName, LastName, Street, City, State, Zip]
    );
    res.json({ message: 'Contact added', newItem: { id: (result as any).insertId, first_name: FirstName, last_name: LastName, street: Street, city: City, state: State, zip: Zip } });
  } catch (err: Error | unknown) {
    if (err instanceof Error) {
      console.log('Database error:', err);
      res.status(500).json({ error: 'Database error', details: err.message });
    } else {
      res.status(500).json({ error: 'Unknown error' });
    }
  }
});

app.put('/contacts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, street, city, state, zip } = req.body;
    await pool.query(
      'UPDATE contacts SET first_name = ?, last_name = ?, street = ?, city = ?, state = ?, zip = ? WHERE id = ?',
      [first_name, last_name, street, city, state, zip, id]
    );
    res.json({ message: 'Contact updated', updatedItem: { id, first_name, last_name, street, city, state, zip } });
  } catch (err: Error | unknown) {
    if (err instanceof Error) {
      console.log('Database error:', err);
      res.status(500).json({ error: 'Database error', details: err.message });
    } else {
      res.status(500).json({ error: 'Unknown error' });
    }
  }
});

app.delete('/contacts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM contacts WHERE id = ?', [id]);
    res.json({ message: 'Contact deleted' });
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

export default app;