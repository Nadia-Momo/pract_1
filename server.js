const express = require('express')
const app = express()
const cors=require("cors")
const dbConfig = require('./dbConfig')
app.use(express.json())
require("dotenv").config()
app.use(cors())
dbConfig();
app.listen(8000, () => {
  console.log(`Server is running`)
})
