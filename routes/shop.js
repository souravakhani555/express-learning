const express = require('express')
const { route } = require('./products')
const { Next } = require('react-bootstrap/esm/PageItem')
const router = express.Router()

router.use((req, res, next)=>{
  console.log('time:',Date.now())
  next()
})
// define the home page route
router.get('/', (req, res) => {
  res.send('shop home page')
})
// define the about route
router.get('/about', (req, res) => {
  res.send('shop about page')
})

module.exports = router