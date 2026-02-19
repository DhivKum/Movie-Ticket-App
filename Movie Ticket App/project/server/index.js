const express = require('express'); 
const dotEnv = require('dotenv')
const connectDB = require('./dbConfig.js')
const app = express(); 
dotEnv.config();

connectDB();

app.get("/", (req, res) => {
    res.send("Hello Dhivya! you are the one who can achieve anything!")
});


app.listen(8080, () => {
    console.log("Server started....")
})