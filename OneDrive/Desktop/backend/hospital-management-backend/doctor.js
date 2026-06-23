const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialization: { type: String, required: true },
    experience: { type: Number, required: true },
    consultationFee: { type: Number, required: true },
    isAvailable: { type: Boolean, default: true },
    workingSchedule: {
        days: [{ type: String, enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }],
        startTime: { type: String, required: true }, 
        endTime: { type: String, required: true } 
    }
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);