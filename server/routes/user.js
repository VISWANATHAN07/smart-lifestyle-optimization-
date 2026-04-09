import express from 'express';
import User from '../models/User.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get current user info
router.get('/me', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update user profile info
router.put('/profile', auth, async (req, res) => {
    try {
        const { username, age, weight, height, location } = req.body;
        
        let user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (username) user.username = username;
        if (age) user.age = age;
        if (weight) user.weight = weight;
        if (height) user.height = height;
        if (location) user.location = location;

        await user.save();
        
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
