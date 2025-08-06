const { validationResult } = require('express-validator');
const Survey = require('../models/survey');

exports.listSurveys = async (req, res) => {
    const surveys = await Survey.findAll();
    res.render('list', { surveys });
};

exports.showForm = async (req, res) => {
    const surveys = await Survey.findAll();
    res.render('form', { errors: [], surveys });
};

exports.createSurvey = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const surveys = await Survey.findAll();
        return res.render('form', { errors: errors.array(), surveys });
    }
    await Survey.create({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        gender: req.body.gender,
        age: req.body.age,
        programmingLanguage: req.body.programmingLanguage,
        otherProgrammingLanguage: req.body.otherProgrammingLanguage || null,
        IDE: req.body.IDE,
        otherIDE: req.body.otherIDE || null,
        usedFramework: req.body.usedFramework,
        otherFramework: req.body.otherFramework || null,
        versionControl: req.body.versionControl,
        otherVersionControl: req.body.otherVersionControl || null
    });
    res.redirect('/');
};

exports.viewSurveyDetail = async (req, res) => {
    const survey = await Survey.findByPk(req.params.id);
    if (!survey) return res.status(404).send('Survey not found');
    res.render('detail', { survey });
};
