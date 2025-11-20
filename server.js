// requires
require('dotenv').config();
const express = require('express');
const connectDB = require('./db/connect');
const auth = require('./middleware/auth.middleware');
const cookieParser = require('cookie-parser');
const path = require ('path')

// Express application object.
const app = express();

//connect MongoDB
connectDB();

// setting ejs tamplete engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));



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

//dashboard
app.use('/dashboard', require('./routes/dashboard.routes'));


// admin route
app.use('/admin', require('./routes/admin.routes'));



app.listen(process.env.PORT, () => {
    console.log("port running at " + process.env.PORT);
});