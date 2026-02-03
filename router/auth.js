const express = require('express')
const { signUpUser } = require('../controllers/authController')
const route=express.Router()
route.post('/signUp',signUpUser)
module.exports=route