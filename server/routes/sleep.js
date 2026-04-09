import express from 'express';
import Sleep from '../models/Sleep.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all sleep records
router.get('/', auth, async (req, res) => {
    try {
        const sleep = await Sleep.find({ user: req.user.id }).sort({ date: -1 });
        res.json(sleep);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Add sleep record
router.post('/', auth, async (req, res) => {
    try {
        const { duration, quality, date } = req.body;

        // Calculate basic score logic
        let score = 0;
        if (duration >= 7 && duration <= 9) score += 60;
        else if (duration >= 6) score += 40;
        else score += 20;

        if (quality === 'Excellent') score += 40;
        else if (quality === 'Good') score += 30;
        else if (quality === 'Fair') score += 20;
        else score += 10;

        const newSleep = new Sleep({
            user: req.user.id,
            date,
            duration,
            quality,
            score
        });

        const sleep = await newSleep.save();
        res.json(sleep);
    } catch (err) {
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

// Delete sleep record
router.delete('/:id', auth, async (req, res) => {
    try {
        const sleep = await Sleep.findById(req.params.id);
        if (!sleep) return res.status(404).json({ message: 'Sleep record not found' });

        if (sleep.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await sleep.deleteOne();
        res.json({ message: 'Sleep record removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
