const mongoose = require("mongoose")
const URL = process.env.MONGODB_URI;
const connectdb=async()=>
{
    try{
        mongoose.connect(URL);
        console.log("connected") 
    }
    catch(err)
    {
        res.status(500).send(err)
    }
}
module.exports = connectdb;