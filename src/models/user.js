const mongoose = require("mongoose");

const userModel = mongoose.model("User", new mongoose.Schema({
    username: String,
    role: String,
    email: String,
    password: String,
    isActive: Boolean
}));

module.exports = userModel;