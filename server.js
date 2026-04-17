const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json());

const getInventory = () => {
    try {
        const data = fs.readFileSync('./inventory.json', 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading inventory.json:", err);
        return [];
    }
};

app.get('/api/search', (req, res) => {
    const query = req.query.q ? req.query.q.toLowerCase() : "";
    const inventory = getInventory();
    const results = inventory
        .filter(item => item[0].toLowerCase().includes(query) || item[1].includes(query))
        .map(item => ({ 
            name: item[0],
            upc: item[1],
            price: item[2]
        }));
    res.json(results);
});

app.listen(3000, () => console.log('Walmart Backend running on port 3000'));
