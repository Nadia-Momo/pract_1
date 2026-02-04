const express = require('express')
const { signUpUser, verifyOtp, resendOtp } = require('../controllers/authController')
const route=express.Router()
route.post('/signUp',signUpUser)
route.post('/verifyOtp',verifyOtp)
route.post('/resendOtp',resendOtp)
module.exports=route