const express = require('express');
const router = express.Router();
const { bookAppointment } = require('./appointmentController');
const { protect } = require('./authMiddleware');

router.post('/', protect, bookAppointment);

module.exports = router;