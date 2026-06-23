const Appointment = require('./Appointment');
const Doctor = require('./Doctor');

exports.bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, timeSlot, reason } = req.body;
        const doctor = await Doctor.findById(doctorId);
        if (!doctor || !doctor.isAvailable) {
            return res.status(400).json({ message: 'Doctor is currently unavailable' });
        }

        const existingAppt = await Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'Cancelled' } });
        if (existingAppt) {
            return res.status(400).json({ message: 'Time slot already booked for this doctor' });
        }
        const appointment = await Appointment.create({
            patientId: req.user._id,
            doctorId,
            date,
            timeSlot,
            reason
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};