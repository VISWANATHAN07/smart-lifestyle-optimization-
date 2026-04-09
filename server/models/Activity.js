import mongoose from 'mongoose';

const ActivitySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    type: {
        type: String, // e.g., 'Workout', 'Meditation', 'Sleep'
        required: true,
    },
    duration: {
        type: Number, // in minutes
        required: true,
    },
    calories: {
        type: Number,
    },
    steps: {
        type: Number,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    notes: {
        type: String,
    },
}, { timestamps: true });

export default mongoose.model('Activity', ActivitySchema);
