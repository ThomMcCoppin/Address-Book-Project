import express from 'express';
import cors from 'cors';
import pool from './db.js';
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(cors()); // enable all cors, can switch to per route later.
app.get('/api/hello', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT NOW() as now');
        if (rows && Array.isArray(rows) && rows.length > 0) {
            res.json({ message: 'Hello from backend', dbTime: rows[0] });
        }
        else {
            res.status(500).json({ error: 'No data returned from database' });
        }
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: 'Database error', details: err.message });
        }
        else {
            res.status(500).json({ error: 'Unknown error' });
        }
    }
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map