const { DataTypes } = require('sequelize');
const sequelize = require('../database/database');

const Survey = sequelize.define('Survey', {
    firstName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    gender: {
        type: DataTypes.STRING
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 18
        }
    },
    programmingLanguage: {
        type: DataTypes.STRING,
        allowNull: false
    },
    otherProgrammingLanguage: {
        type: DataTypes.STRING,
    },
    IDE: {
        type: DataTypes.STRING
    },
    otherIDE: {
        type: DataTypes.STRING,
    },
    usedFramework: {
        type: DataTypes.STRING,
    },
    otherFramework: {
        type: DataTypes.STRING,
    },
    versionControl: {
        type: DataTypes.STRING,
    },
    otherVersionControl: {
        type: DataTypes.STRING,
    }
});

module.exports = Survey;
