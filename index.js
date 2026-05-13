const express = require('express') 
require('dotenv').config()
const app = express()
const port = process.env.PORTgot

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('This is the about page')
})

app.get('/login', (req, res) => {
  res.send('This is the login page')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
