const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Signature = sequelize.define('Signature', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    city: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    state: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    tableName: 'SIGNATURES',
    timestamps: false,
});

module.exports = Signature;