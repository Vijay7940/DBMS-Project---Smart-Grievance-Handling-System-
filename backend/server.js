const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ message: 'Civic Issue API is running' });
});

// Routes will be added here
app.use('/api', require('./routes/authRoutes'));
app.use('/api', require('./routes/issueRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
