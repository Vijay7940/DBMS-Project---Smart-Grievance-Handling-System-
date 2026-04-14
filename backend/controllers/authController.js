const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// @route   POST /api/register
// @desc    Register a new citizen (or admin)
const register = async (req, res) => {
    const { name, email, mobile, area, password } = req.body;
    try {
        const [existing] = await db.execute('SELECT email FROM Citizen WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        // Force role to 'citizen' for all new registrations
        const role = 'citizen';
        
        const [result] = await db.execute(
            'INSERT INTO Citizen (name, email, mobile, area, password, role) VALUES (?, ?, ?, ?, ?, ?)',
            [name, email, mobile, area, hashedPassword, role]
        );
        
        const token = jwt.sign({ id: result.insertId, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
        
        res.status(201).json({
            citizen_id: result.insertId,
            name, email, role, token
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   POST /api/login
// @desc    Authenticate user & get token
const login = async (req, res) => {
    const { email, password } = req.body;

    // Special Admin Login Case
    if (email === 'admin1112@gmail.com' && password === 'admin$1112') {
        const token = jwt.sign({ id: 999, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '30d' });
        return res.json({
            citizen_id: 999,
            name: 'System Admin',
            email: 'admin1112@gmail.com',
            role: 'admin',
            token
        });
    }

    try {
        const [users] = await db.execute('SELECT * FROM Citizen WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        
        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        
        const token = jwt.sign({ id: user.citizen_id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '30d' });
        
        res.json({
            citizen_id: user.citizen_id,
            name: user.name,
            email: user.email,
            role: user.role,
            token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { register, login };
