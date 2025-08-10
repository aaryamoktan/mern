const mongoose = require("mongoose");
const jwt  = require('jsonwebtoken')
const userSchmea = new mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    Email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    number:{
        type:Number,
        required:true
    },
    isAdmin:{
        type:Boolean ,
        default:false
    }
})
userSchmea.methods.generateToken = async function()
{
    try{
        return jwt.sign({
            userId : this._Id,
            number :this.number,
            isAdmin : this.isAdmin
        },
        process.env.JWT,
        {
            expiresIn:"30d"
        }
    )
    }
    catch(err)
    {
        console.log(err)
    }
}
const User = new mongoose.model("practiseData",userSchmea);
module.exports = User;