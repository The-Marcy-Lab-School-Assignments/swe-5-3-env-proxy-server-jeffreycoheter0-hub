//////////////////////////
// Imports
//////////////////////////

const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

// .env values are added to process.env

//////////////////////////
// Constants
//////////////////////////

const port = 8080;
const pathToFrontend = path.join(__dirname, '../frontend');
const app = express();

//////////////////////////
// Middleware/Controllers
//////////////////////////

const logRoutes = (req, res, next) => {
    const time = new Date().toLocaleString();
    console.log(`${req.method}: ${req.originalUrl} - ${time}`);
    next(); // Passes the request to the next middleware/controller
};
// Register the logRoutes middleware globally to log all requests
app.use(logRoutes);

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

const getGifs = async (req, res, next) => {
    try {
        const { search } = req.query;
        const url = search
            ? `https://api.giphy.com/v1/gifs/search?limit=3&rating=g&api_key=${process.env.API_KEY}&q=${encodeURIComponent(search)}`
            : `https://api.giphy.com/v1/gifs/trending?limit=3&rating=g&api_key=${process.env.API_KEY}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
        }
        const data = await response.json();

        // The server filters the data for us, so we just return the data as is
        res.send(data);
    }
    catch (error) {
        console.log("Error caught! " + error.message);
        res.status(503).send({ error });
    }
}


app.get('/api/gifs', getGifs);

//////////////////////////
// Listener
//////////////////////////

app.listen(port, () => console.log(`listening at http://localhost:${port}`)); 