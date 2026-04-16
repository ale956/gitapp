import express from 'express'

import path from 'node:path'
app.use(express.static( 'public'))

const app = express()
const port = 3000;



app.get('/', (req, res) => {
  res.send('<h1>Hola Mundo - Bienvenido a la clase de GIT </h1>')

})
  
app.get('/ecommerce', (req, res) => {
  res.sendFile(path.join('public', 'index.html'))
})

app.get('/hola', (req, res) => {
  res.send('<h1>Hola Mundo</h1>')
})

app.listen(port, () => {
  console.log('Server is running on http://localhost:${port}')
})