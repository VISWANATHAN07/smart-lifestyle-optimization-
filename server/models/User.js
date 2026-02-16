import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    streak: {
        type: Number,
        default: 0,
    },
    lastActivityDate: {
        type: Date,
    },
    // Future fields: profile settings, etc.
});

export default mongoose.model('User', UserSchema);
