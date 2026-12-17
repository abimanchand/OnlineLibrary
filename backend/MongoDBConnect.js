const mongoose = require('mongoose')

async function connectDB() {
  await mongoose.connect('mongodb://127.0.0.1:27017/AbhimanOnlineLibraryDB', {
    serverSelectionTimeoutMS: 6000
  })
  console.log('MongoDB connected | AbhimanOnlineLibraryDB.BookCollection2')
}
module.exports = connectDB
