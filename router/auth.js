const express = require('express')
const { signUpUser, verifyOtp, resendOtp, signInUser } = require('../controllers/authController')
const route=express.Router()
route.post('/signUp',signUpUser)
route.post('/verifyOtp',verifyOtp)
route.post('/resendOtp',resendOtp)
route.post('/signIn',signInUser)
module.exports=route