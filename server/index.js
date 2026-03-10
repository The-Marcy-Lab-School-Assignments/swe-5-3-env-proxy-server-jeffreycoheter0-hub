//////////////////////////
// Imports
//////////////////////////

const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

// .env values are added to process.env
console.log(process.env.URL); // xyz

//////////////////////////
// Constants
//////////////////////////

const port = 5173;
const pathToFrontend = path.join(__dirname, '../frontend');
const app = express();

//////////////////////////
// Middleware/Controllers
//////////////////////////

const logRoutes = (req, res, next) => {
    const time = new Date().toLocaleString();
    console.log(`${req.method}: ${process.env.URL} - ${time}`);
    next(); // Passes the request to the next middleware/controller
};
// Register the logRoutes middleware globally to log all requests
app.use(logRoutes);

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

const getGifs = async (req, res, next) => {
    try {
        // The URL is a relative path to the same-origin server
        const response = await fetch(process.env.URL);

        if (!response.ok) {
            throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
        }
        const data = await response.json();

        // The server filters the data for us, so we just return the data as is
        res.send(data);
    }
    catch (error) {
        console.log("Error caught! " + error.message);
        res.send(error);
    }
}


app.get('/api/gifs', getGifs);

//////////////////////////
// Listener
//////////////////////////

app.listen(port, () => console.log(`listening at http://localhost:${port}`)); 