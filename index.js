const express = require('express')
const app = express()
const shop = require('./routes/shop')
const port = 3000
const fs = require("fs")

app.use('/shop', shop)

app.use((req, res, next) =>{
  console.log(req.headers)
  req.Sourav = "Hi I am sourav";
  // fs.appendFileSync("logs.txt", `${Date.now} is a ${req.method} \n`)
  console.log(`${Date.now} is a ${req.method}`)
  next()
})

app.use((req, res, next) =>{
  console.log("M2")
  next()
})

app.get('/', (req, res) => {
  res.send('This is get request')
})

app.get('/about', (req, res) => {
  res.send('This is post request ')
})

app.get('/contact', (req, res) => {
  res.send('This is put request')
})




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
