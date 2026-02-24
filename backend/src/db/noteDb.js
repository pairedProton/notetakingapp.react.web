const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectToDB = ()=>{
    mongoose.connect(`${process.env.MONGODB_URI}/noteData`)
.then(()=>{
    console.log("Database connected");
})
.catch((err)=>{
    console.log(err);
})
}

module.exports = connectToDB;