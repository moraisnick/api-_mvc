const { User } = require('../models');

//get all users
exports.getAll = async(req, res) => {
    const users = await User.findAll();
    res.json(users);
}