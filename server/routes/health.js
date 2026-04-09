import express from 'express';
import Health from '../models/Health.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all health records
router.get('/', auth, async (req, res) => {
    try {
        const health = await Health.find({ user: req.user.id }).sort({ date: -1 });
        res.json(health);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Add health record
router.post('/', auth, async (req, res) => {
    try {
        const newHealth = new Health({
            user: req.user.id,
            ...req.body
        });

        const health = await newHealth.save();
        res.json(health);
    } catch (err) {
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

// Delete health record
router.delete('/:id', auth, async (req, res) => {
    try {
        const health = await Health.findById(req.params.id);
        if (!health) return res.status(404).json({ message: 'Record not found' });

        if (health.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await health.deleteOne();
        res.json({ message: 'Record removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
