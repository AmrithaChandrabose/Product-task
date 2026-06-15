//1. import mongoose
const mongoose = require('mongoose')

//2 schema creation
const productSchema = mongoose.Schema({
   userId:Number,
  id: Number,
  title: String,
  description: String,
  category: String,
  price: Number,
  discountPercentage: Number,
  rating: Number,
  stock: Number,
  brand: String
})

//3 model creation
const product = mongoose.model('product', productSchema)
module.exports = product