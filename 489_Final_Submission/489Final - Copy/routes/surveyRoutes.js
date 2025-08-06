const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const surveyController = require('../controllers/surveyController');

router.get('/', surveyController.showForm);

router.post('/create', [
    body('lastName').isLength({min: 5, max: 15}).withMessage('Last Name must be between 5-15 characters'),
    body('firstName').isLength({min: 5, max: 15}).withMessage('First Name must be between 5-15 characters'),
    body('age').isInt({ min: 18 }).withMessage('Age must be 18 or older'),
    body('programmingLanguage').notEmpty().withMessage('Programming Language is required')
], surveyController.createSurvey);

router.get('/detail/:id', surveyController.viewSurveyDetail);

module.exports = router;
