require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db'); 
const authRoutes = require('./authRoutes'); 
const appointmentRoutes = require('./appointmentRoutes'); 

connectDB();

const app = express();
app.use(cors());
app.use(express.json()); 
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});