const bcrypt= require("bcrypt")
const User = require("../models/userModel")
const ContatcD = require("../models/contactModel")
const home = async (req, res) => {
    try {
        res.status(200).send("welcome to home")
    }
    catch (err) {
        console.log(err)
    }
}
const Contact = async(req,res)=>
{
    try{
        const {userName,Email,Message} = req.body;
        const query = await ContatcD.create({userName,Email,Message})
        res.status(200).json({data:query,message:"You data is recorded"})
    }
    catch(err)
    {
        res.status(500).json({Message:err})
    }
}
const login = async (req, res) => {
    try {
        const {Email,password} = req.body
        const found = await User.findOne({Email})
      if(found)
      {
        const psswordMatch = await bcrypt.compare(password,found.password);
        if(psswordMatch)
        {
            res.status(200).json({message:"welocme",token : await found.generateToken(),userId:found._id.toString()})
         }
        else{
            res.status(400).json({message:"invalid cretincial"})
        }
      }
      else{
        res.status(400).json({message:"invalid cretincial"})
      }
     
    }
    catch (err) {
        console.log(err)
    }
}
const reg = async (req, res) => {

    try {
       const {userName,Email,password,number} = req.body;
       const findEmail = await User.findOne({Email})
       if(findEmail)
       {
        res.status(400).json({message:"Email is already exit"})
       }
       const saltround = 10;
       const hashPassword = await bcrypt.hash(password,saltround)
       const data =  await User.create({ Email, password:hashPassword,number,userName });
        res.status(200).json({message:data +"registration succefull", token:await data.generateToken(),userId:data._id.toString()})

    }
    catch (err) {
        console.log(err)
    }
}
module.exports = { home, login, reg,Contact }