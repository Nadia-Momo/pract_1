const userSchema = require("../models/userSchema");
const { sendEmail } = require("../services/emailServices");
const { emailVerifyTem } = require("../services/emailTemplate");
const { generateOTP } = require("../services/helpers");
const { isValidEmail } = require("../services/validation");

const signUpUser=async(req,res)=>{
try {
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
sendEmail({email,Subject:"Email Verification",otp:generateOtp,Template:emailVerifyTem})
user.save()
 res.status(201).send({message:"Registration successfully please verify your email"})
} catch (error) {
  return  res.status(500).send("Internal server error")
}
}
const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  if (!email) {
    return res.status(400).send({ message: "Email is required" });
  }
  if (!otp) {
    return res.status(400).send({ message: "Otp is required" });
  }

  const user = await userSchema.findOne({
    email,
    otp: Number(otp),
    otpExpires: { $gt: new Date() },
    isVerified: false
  });

  if (!user) {
    return res.status(400).send({ message: "Invalid or expired otp" });
  }

  user.isVerified = true;
  user.otp = null;
  user.otpExpires = null;

  await user.save();

  res.status(200).send({ message: "Verified successfully" });
};
const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).send({ message: "Email is required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).send({ message: "Email is not valid" });
    }

    const user = await userSchema.findOne({
      email,
      isVerified: false
    });

    if (!user) {
      return res.status(400).send({ message: "Invalid request" });
    }

    const generateOtp = generateOTP();

    user.otp = generateOtp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);

    await user.save(); 

    await sendEmail({
      email,
      Subject: "Email Verification",
      otp: generateOtp,
      Template: emailVerifyTem
    });

    res.status(200).send({ message: "Resending otp successfully" });

  } catch (error) {
    console.error(error);
    return res.status(500).send({ message: "Internal server error" });
  }
};
const signInUser=async(req,res)=>{
// try {
const {email,password}=req.body;
  if(!email){
 return res.status(400).send('Email is required')
    }
      if(!isValidEmail(email)){
        return res.status(400).send('Email is not valid')
    }
          if(!password){
        return res.status(400).send('Password is required')
    }
    const existingUser=await userSchema.findOne({email})
    if(!existingUser){
   return res.status(400).send("User doesn't exist")
    }
 const matchpass=await existingUser.comparePassword(password) 
 if(!matchpass){
  return res.status(400).send({message:"Password is incorrect"})
 }
res.status(200).send({message:"Sign in successfully"})
// } catch (error) {
//   return res.status(500).send({message:"Internal server error"})
// }
}
module.exports={signUpUser,verifyOtp,resendOtp,signInUser}