const userModel = require("../models/user");

const getUsers = async (req, res) => {
    try {
        const users = await userModel.find();
        if (!users) {
            return res.status(404).json({ message: "Users not found" });
        }
        res.status(200).json(users);
    } catch (error) {
        console.log("error: ", error)
    }
}

module.exports = { getUsers };