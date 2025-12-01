const mongoose = require("mongoose");
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);
        console.log(`DB connected ${connect.connection.host}`);
    } catch (error) {
        console.log("error: ", error);
    }
};

module.exports = connectDB;
