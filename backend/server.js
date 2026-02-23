const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { generateRecommendations } = require('./recommendationEngine');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/recommend', async (req, res) => {
    try {
        const userData = req.body;
        const recommendations = await generateRecommendations(userData);
        res.json(recommendations);
    } catch (error) {
        console.error('Error generating recommendations:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
