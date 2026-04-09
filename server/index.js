import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import activityRoutes from './routes/activities.js';
import goalRoutes from './routes/goals.js';
import userRoutes from './routes/user.js';
import dashboardRoutes from './routes/dashboard.js';
import sleepRoutes from './routes/sleep.js';
import nutritionRoutes from './routes/nutrition.js';
import healthRoutes from './routes/health.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/user', userRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/sleep', sleepRoutes);
app.use('/api/nutrition', nutritionRoutes);
app.use('/api/health', healthRoutes);

// Base route
app.get('/', (req, res) => {
    res.send('Smart Lifestyle Optimization Engine API');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
