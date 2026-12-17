const mongoose = require('mongoose')

const BookScheme = new mongoose.Schema({
  booktitle: {type: String, required: true, trim: true},
  PubYear: {type: Number, required: true, min: 1980, max: 2025, validate: Number.isInteger},
  author: {type: String, trim: true, required: true},
  Topic: {type: String, required: true, enum: ['Computer Science','Programming','Data Science','AI','Engineering']},
  formate: {type: String, required: true, enum: ['Hard Copy','Electronic Copy']}
})

module.exports = mongoose.model('bookmodel', BookScheme, 'BookCollection2')
