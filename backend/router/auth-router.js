const express = require("express");
const vlaidate=require("../middleware/middlewareValidator")
const signup = require("../Validator/authValidator")
const login  = require("../Validator/authValidator")
const router = express.Router();

const auth =require("../controller/auth-controllor")
router.route("/").get(auth.home)
router.route("/registration").post(vlaidate(signup),auth.reg)
router.route("/login").post(auth.login)
router.route("/Contact").post(auth.Contact)
module.exports =  router;
