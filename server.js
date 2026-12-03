
const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

const API_URL = 'https://api.restcountries.com/countries/v5';
const API_KEY = process.env.API_KEY;
const PORT = process.env.PORT || 3000;

// Serve your frontend files
app.use(express.static(__dirname, { dotfiles: 'deny' }));

// Get all countries
app.get('/api/countries', async (req, res) => {
    try {
        const query = new URLSearchParams(req.query);

        const response = await fetch(
            `${API_URL}?${query}`,
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch countries' });
    }
});

// Get one country by common name
app.get('/api/countries/names.common/:name', async (req, res) => {
    try {
        const name = encodeURIComponent(req.params.name);

        const response = await fetch(
            `${API_URL}/names.common/${name}`,
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch country' });
    }
});

// Get a country by alpha-3 code
app.get('/api/countries/codes.alpha_3/:code', async (req, res) => {
    try {
        const code = encodeURIComponent(req.params.code);

        const response = await fetch(
            `${API_URL}/codes.alpha_3/${code}`,
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch border country' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
