// requires
require('dotenv').config();
const express = require('express');
const connectDB = require('./db/connect');
const auth = require('./middleware/auth.middleware');
const cookieParser = require('cookie-parser');




// Express application object.
const app = express();

//connect MongoDB
connectDB();

// middleware to convert the body data
app.use(express.json());
app.use(cookieParser());


// Needed to read form data
app.use(express.urlencoded({ extended: true }));

app.get('/protected', auth, (req, res) => {
    res.json({ message: "You are logged in", user: req.user });
});

// auth route
app.use('/auth', require('./routes/auth.routes'));

// admin route
app.use('/admin', require('./routes/admin.routes'));



app.listen(process.env.PORT, () => {
    console.log("port running at " + process.env.PORT);
});