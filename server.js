const express = require('express')
const app = express()
const cors=require("cors")
const dbConfig = require('./dbConfig')
const  route  = require('./router')
app.use(express.json())
require("dotenv").config()
app.use(cors())
dbConfig();
app.use(route)
app.listen(8000, () => {
  console.log(`Server is running`)
})
