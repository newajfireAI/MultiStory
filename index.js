const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
const app = express()
const port = 3000

app.use(cors());
app.use(express.json())

mongoose.connect(`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.o2ffcdm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`)
.then(()=>console.log('Mult6i Story Database is Connected Successfully..........'))

//  API FOR USE Start -------------------------------------

//  API FOR USE End ---------------------------------------

app.get('/', (req, res) => {
  res.send('Multi Story Server is Running...................!')
})
app.listen(port, () => {
  console.log(`Multi Story Server is Running on port: ${port}`)
})
