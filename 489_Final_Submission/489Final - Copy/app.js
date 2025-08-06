var createError = require('http-errors');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

const express = require('express');
const validators = require('express-validator');
const app = express();
const surveyRoutes = require('./routes/surveyRoutes');
const sequelize = require('./database/database');


app.use(logger('dev'));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use('/', surveyRoutes);

sequelize.sync().then(() => {
    app.listen(3000, () => console.log('Server started at http://localhost:3000'));
});

module.exports = app;