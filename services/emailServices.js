const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
service: "gmail",
  port: 587,
  secure: false, 
  auth: {
    user: "mahbubamomo638@gmail.com",
    pass: "nhee xhoq erlf wpqi",
  },
});
const sendEmail=async({email,Subject,otp})=>{
await transporter.sendMail({
    from: '"Ecommerce" <mahbubamomo638@gmail.com>',
    to: email,
    subject:Subject,
 // Plain-text version of the message
    html: `<b>Email verification Otp:${otp}</b>`, // HTML version of the message
  });
}
module.exports={sendEmail}