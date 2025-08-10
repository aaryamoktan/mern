const mongoose = require('mongoose');
const { required } = require('../Validator/authValidator');
const dataFromvisiter = new mongoose.Schema({
userName:{
    type:String,required:true,
},
Email:{
    type:String,
    required:true
},
Message:{
    type:String,
    required:true
}
})
const newdata = new mongoose.model("queries",dataFromvisiter)
module.exports = newdata