
import express from 'express';
import mongoose from 'mongoose';

import cors from 'cors';
import config from './config/config.js';
import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';

const app = express();

// Middlewares
app.use(cors({
  origin: "*", // frontend URL (Vite default)
  credentials: true, // allow cookies
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Database connection
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/project', projectRoutes);

// Server start
const port = config.port || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
