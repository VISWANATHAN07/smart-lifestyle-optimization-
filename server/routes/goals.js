import express from 'express';
import Goal from '../models/Goal.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all goals
router.get('/', auth, async (req, res) => {
    try {
        const goals = await Goal.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(goals);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Add new goal
router.post('/', auth, async (req, res) => {
    try {
        const newGoal = new Goal({
            user: req.user.id,
            ...req.body,
        });
        const goal = await newGoal.save();
        res.json(goal);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update goal progress
router.patch('/:id', auth, async (req, res) => {
    try {
        const { currentValue, isCompleted } = req.body;
        let goal = await Goal.findById(req.params.id);
        if (!goal) return res.status(404).json({ message: 'Goal not found' });

        if (goal.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        if (currentValue !== undefined) goal.currentValue = currentValue;
        if (isCompleted !== undefined) goal.isCompleted = isCompleted;

        await goal.save();
        res.json(goal);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Delete goal
router.delete('/:id', auth, async (req, res) => {
    try {
        const goal = await Goal.findById(req.params.id);
        if (!goal) return res.status(404).json({ message: 'Goal not found' });

        if (goal.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await goal.deleteOne();
        res.json({ message: 'Goal removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
