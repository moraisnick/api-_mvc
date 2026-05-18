const sequelize = require('../config/database');
const User = require('./user');

sequelize.sync();
modulo.exports = {
    sequelize,
    User
}