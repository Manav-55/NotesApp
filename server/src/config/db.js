const mongoose = require("mongoose");

async function connectDB() {

    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to the database");
        
    }
    catch(error){
        console.log("Database connection error", error);


    }
}

module.exports = connectDB
