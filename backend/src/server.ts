import express from 'express';
import { connectDB } from './config/db';  // ← импорт

const app = express();
const port = process.env.PORT || 5000;

// Подключение к БД
connectDB();  // ← вызов до listen

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});