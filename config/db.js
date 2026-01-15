require('dotenv').config()
const mongoose = require('mongoose')
dbString = process.env.connectionString
mongoose.connect(dbString).then(()=>{
    console.log("Connected to Mongodb");
    
}).catch((err)=>{
    console.log("error in connectingString"+err);
    
})