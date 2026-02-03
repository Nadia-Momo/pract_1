const mongoose=require("mongoose");
const bcrypt = require('bcrypt');
const userSchema=new mongoose.Schema({
fullname:{
    type:String,

},
email:{
    type:String,
    required:true,
    unique:true
},
password:{
    type:String,
    required:true,
},
phone:{
    type:String
},
address:{
    type:String
},
role:{
    type:String,
    default:"user",
    enum:["admin","user"]
},
isVerified:{
    type:Boolean,
    default:false
},
otp:{
  type:Number,
default:null
},
otpExpires:{
 type:Date   
}
},{timestamps:true})
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return ;
try {
this.password = await bcrypt.hash(this.password, 10);
  } catch (error) {
console.log(error)
  }
});
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};
module.exports=mongoose.model('user',userSchema)