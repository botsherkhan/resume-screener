import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import screenRoutes from './routes/screen.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb' }));

// Routes
app.use('/api', screenRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Resume Screener Backend running on http://localhost:${PORT}`);
  console.log(`📝 POST http://localhost:${PORT}/api/screen to screen resumes`);
});
