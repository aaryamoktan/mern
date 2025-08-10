require('dotenv').config();
const express = require("express")
const cors = require("cors");
const app = express();
const connectdb = require("./utils/DB")
const router = require("./router/auth-router");
const errormiddle = require('./middleware/error-middleware');
app.use(express.json())
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use("/",router)
app.use(errormiddle)
const port = 4000;
connectdb().then(()=>
{
app.listen(port,()=>
{
    console.log(`port number ${port} `)
})
})
