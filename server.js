const express = require('express');
const app = express();
const PORT = 3000;


const logger = require('./Routes/logger');
const errorHandler = require('./Routes/errorhandler');

app.use(express.json());

app.use(logger);

app.get('/data', (req, res) => {
    res.json({ info:'Here is your data' });
});

app.get('/error', (req, res, next) => {
    const err = new Error('This is a test error');
    err.status = 400;
    next(err);
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});