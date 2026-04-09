import mongoose from 'mongoose';

const HealthSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    weight: {
        type: Number,
    },
    heartRate: {
        type: Number, // bpm
    },
    bloodPressure: {
        type: String, // e.g. "120/80"
    },
    mood: {
        type: String,
        enum: ['Great', 'Good', 'Okay', 'Bad', 'Awful'],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model('Health', HealthSchema);
