import express from 'express';
// import cors from 'cors';
const app = express();
const PORT = 3000;
// const cors = cors();
app.use(express.json());
// app.use(cors());
app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from backend' });
});
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
//# sourceMappingURL=index.js.map