const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes/api');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Parse JSON
app.use(express.json());

// CORS
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept"
    );
    next();
});

// Todo API routes
app.use('/api', routes);

// MongoDB connection
mongoose.connect(process.env.DB)
    .then(() => console.log('Database connected successfully'))
    .catch(err => console.log(err));

// Home page only
app.get('/', (req, res) => {
    res.send('Welcome to Express');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});















































