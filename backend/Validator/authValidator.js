const {z} = require('zod')
const signup =z.object({
    userName:z.string({required_error:"username is required"}).trim().min(3,{message:"name must be more then 3 character"}),
   Email:z.string({required_error:"Email is Required"}).trim().email("Invalid Email Formate").min(3,{message:"Email must be At least 3 character"})
   .max(255,{message:"Email must not be more then 255 character"}),
    password:z.string({required_error:"Password is required"}).trim().min(7,{message:"password must have atleast 7 character"}),
    number:z.string({required_error:"number required"}).min(10,{message:"number must have atleast 10character"})
      
})
const login = z.object({
    Email:z.string({required_error:"Email is Required"}).trim().email("Invalid Email Formate").min(3,{message:"Email must be At least 3 character"})
   .max(255,{message:"Email must not be more then 255 character"}),
    password:z.string({required_error:"Password is required"}).trim().min(7,{message:"password must have atleast 7 character"}),
    
})
module.exports = signup;
module.exports = login