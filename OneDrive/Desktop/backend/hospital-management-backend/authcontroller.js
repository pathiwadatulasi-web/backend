const User = require('./User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};
exports.registerUser = async (req, res) => {
    try {
        const { name, phone, password, role } = req.body;

        const userExists = await User.findOne({ phone });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        const user = await User.create({ name, phone, password, role });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                phone: user.phone,
                role: user.role,
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { phone, password } = req.body;

        const user = await User.findOne({ phone });

        if (user && (await user.matchPassword(password))) {
            user.loginHistory.push({ timestamp: new Date(), ipAddress: req.ip });
            await user.save();

            res.json({
                _id: user._id,
                name: user.name,
                phone: user.phone,
                role: user.role,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid phone number or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};