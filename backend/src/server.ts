import express from 'express';
import { connectDB } from './config/db';
import authRoutes from './routes/auth';

const app = express();
const port = process.env.PORT || 5000;


app.use(express.json());

connectDB();

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.use('/api/auth', authRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});