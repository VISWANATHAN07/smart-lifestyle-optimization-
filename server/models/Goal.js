import mongoose from 'mongoose';

const GoalSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    targetValue: {
        type: Number,
        required: true,
    },
    currentValue: {
        type: Number,
        default: 0,
    },
    type: {
        type: String, // e.g., 'weight', 'steps', 'water'
        required: true,
    },
    deadline: {
        type: Date,
    },
    isCompleted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

export default mongoose.model('Goal', GoalSchema);
