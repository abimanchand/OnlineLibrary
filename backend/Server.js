const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const Books = require('./BooksSchema')
const connectDB = require('./MongoDBConnect')
const app = express()
const port = Number(process.env.PORT || 5000)
app.use(cors({ origin: /^http:\/\/(127\.0\.0\.1|localhost):\d+$/ }))
app.use(express.json())
app.use(express.urlencoded({extended:false}))

// Only accept the five book fields from the form.
function fields(body = {}) {
  const book = {}
  for (const key of ['booktitle', 'PubYear', 'author', 'Topic', 'formate']) {
    if (Object.hasOwn(body, key)) book[key] = body[key]
  }
  return book
}
app.param('id', (req,res,next,id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({error:'Invalid book ID.'})
  next()
})

app.get('/', (req,res) => res.send('Online Library API'))
app.get('/about', (req,res) => res.send('CN5006 Online Library using React, Express and MongoDB'))
app.get('/allbooks', async (req,res) => {
  res.json(await Books.find().sort({booktitle:1}))
})
app.get('/getbook/:id', async (req,res) => {
  const book = await Books.findById(req.params.id)
  if (!book) return res.status(404).json({error:'Book not found.'})
  res.json(book)
})
app.post('/addbooks', async (req,res) => {
  const book = await new Books(fields(req.body)).save()
  res.status(201).json({message:'Book added successfully.',book})
})
app.post('/updatebook/:id', async (req,res) => {
  const changes = fields(req.body)
  if (!Object.keys(changes).length) return res.status(400).json({error:'No book fields supplied.'})
  const book = await Books.findByIdAndUpdate(req.params.id, {$set:changes},
    {returnDocument:'after',runValidators:true})
  if (!book) return res.status(404).json({error:'Book not found.'})
  res.json({message:'Book updated successfully.',book})
})
app.post('/deleteBook/:id', async (req,res) => {
  const book = await Books.findByIdAndDelete(req.params.id)
  if (!book) return res.status(404).json({error:'Book not found.'})
  res.json({message:'Book deleted successfully.'})
})
app.use((error,req,res,next) => {
  if (error.name === 'ValidationError' || error.status === 400)
    return res.status(400).json({error:'Check the book details and try again.'})
  console.error(error.message)
  res.status(500).json({error:'Database request failed.'})
})
connectDB().then(() => {
  const server = app.listen(port,'127.0.0.1', () => {
    console.log('Server running on port ' + port)
    console.log('Abhiman Chand | 3238354')
  })
  server.on('error', err => { console.error(err.message); process.exit(1) })
  for (const signal of ['SIGTERM','SIGINT']) process.once(signal, async () => {
    server.close()
    await mongoose.disconnect()
    process.exit(0)
  })
}).catch(err => {
  console.error('Start local MongoDB on port 27017. ' + err.message)
  process.exit(1)
})
