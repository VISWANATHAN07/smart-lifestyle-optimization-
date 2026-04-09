import express from 'express';
import Nutrition from '../models/Nutrition.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all nutrition records
router.get('/', auth, async (req, res) => {
    try {
        const nutrition = await Nutrition.find({ user: req.user.id }).sort({ date: -1 });
        res.json(nutrition);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Add nutrition record
router.post('/', auth, async (req, res) => {
    try {
        const newNutrition = new Nutrition({
            user: req.user.id,
            ...req.body
        });

        const nutrition = await newNutrition.save();
        res.json(nutrition);
    } catch (err) {
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

// Delete nutrition record
router.delete('/:id', auth, async (req, res) => {
    try {
        const nutrition = await Nutrition.findById(req.params.id);
        if (!nutrition) return res.status(404).json({ message: 'Record not found' });

        if (nutrition.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await nutrition.deleteOne();
        res.json({ message: 'Record removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
