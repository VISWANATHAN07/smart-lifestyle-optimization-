import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';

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
app.use('/api/activities', (await import('./routes/activities.js')).default);
app.use('/api/goals', (await import('./routes/goals.js')).default);
app.use('/api/user', (await import('./routes/user.js')).default);

// Base route
app.get('/', (req, res) => {
    res.send('Smart Lifestyle Optimization Engine API');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
