const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/database");
const { getUsers } = require("./src/controllers/user");
dotenv.config();
const app = express();

// Import Routes 
const userRoutes = require("./src/routes/user");

// Connect mongodb database
connectDB();


// Health check endpoint
app.get("/health", (req, res) => {
    res.send("Server is ok")
})

// User route 
app.use("/users", userRoutes);


const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});