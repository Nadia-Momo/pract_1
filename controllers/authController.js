const userSchema = require("../models/userSchema");
const { sendEmail } = require("../services/emailServices");
const { generateOTP } = require("../services/helpers");
const { isValidEmail } = require("../services/validation");

const signUpUser=async(req,res)=>{
// try {
    const {fullname,email,password,phone,address}=req.body;
    if(!fullname){
        return res.status(400).send('fullname is required')
    }
      if(!email){
        return res.status(400).send('Email is required')
    }
    if(!isValidEmail(email)){
        return res.status(400).send('Email is not valid')
    }
        if(!password){
        return res.status(400).send('Password is required')
    }
          if(!phone){
        return res.status(400).send('Phone is required')
    }
             if(!address){
        return res.status(400).send('Address is required')
    }
    const existingUser=await userSchema.findOne({email:email});
    if(existingUser){
        return res.status(400).send({message:"User with this email already exist"})
    }
  const  generateOtp=generateOTP()
const user=new userSchema({
  fullname,  
  email,
 password,
 phone,
 address,
 otp:generateOtp,
 otpExpires:Date.now()+10*60*1000
});
sendEmail({email,Subject:"Email Verification",otp:generateOtp})
user.save()
 res.status(201).send({message:"Registration successfully please verify your email"})
// } catch (error) {
//     res.status(500).send("Internal server error")
// }
}
module.exports={signUpUser}