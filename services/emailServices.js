const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
service: "gmail",
  port: 587,
  secure: false, 
  auth: {
    user: "mahbubamomo638@gmail.com",
    pass: "nhee xhoq erlf wpqi",
  }
});
const sendEmail=async({email,Subject,otp,Template})=>{
await transporter.sendMail({
    from: '"Ecommerce" <mahbubamomo638@gmail.com>',
    to: email,
    subject:Subject,
    html: Template({otp}),
  });
}
module.exports={sendEmail}