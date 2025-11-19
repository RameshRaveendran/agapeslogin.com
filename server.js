// requires
require('dotenv').config();
const express = require('express');
const connectDB = require('./db/connect');

// Express application object.
const app = express();

//connect MongoDB
connectDB();

app.use('/', (req, res) => {
    res.end('server is live now');
});

app.listen(process.env.PORT, () => {
    console.log("port running at " + process.env.PORT);
});