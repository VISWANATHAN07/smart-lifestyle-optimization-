import express from 'express';
import Activity from '../models/Activity.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all activities for user
router.get('/', auth, async (req, res) => {
    try {
        const activities = await Activity.find({ user: req.user.id }).sort({ date: -1 });
        res.json(activities);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Add new activity
router.post('/', auth, async (req, res) => {
    try {
        const newActivity = new Activity({
            user: req.user.id,
            ...req.body,
        });
        const activity = await newActivity.save();

        // Update User Streak
        const user = await import('../models/User.js').then(m => m.default.findById(req.user.id));

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let lastActivityDate = user.lastActivityDate ? new Date(user.lastActivityDate) : null;
        if (lastActivityDate) lastActivityDate.setHours(0, 0, 0, 0);

        if (!lastActivityDate) {
            // First activity
            user.streak = 1;
            user.lastActivityDate = today;
        } else if (today.getTime() === lastActivityDate.getTime()) {
            // Activity on same day, do nothing to streak
        } else if (today.getTime() === lastActivityDate.getTime() + 86400000) {
            // Consecutive day
            user.streak += 1;
            user.lastActivityDate = today;
        } else {
            // Streak broken
            user.streak = 1;
            user.lastActivityDate = today;
        }

        await user.save();

        res.json({ activity, streak: user.streak });
    } catch (err) {
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

// Update activity
router.put('/:id', auth, async (req, res) => {
    try {
        const activity = await Activity.findById(req.params.id);
        if (!activity) return res.status(404).json({ message: 'Activity not found' });

        if (activity.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        const updatedActivity = await Activity.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );

        res.json(updatedActivity);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Delete activity
router.delete('/:id', auth, async (req, res) => {
    try {
        const activity = await Activity.findById(req.params.id);
        if (!activity) return res.status(404).json({ message: 'Activity not found' });

        if (activity.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await activity.deleteOne();
        res.json({ message: 'Activity removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
