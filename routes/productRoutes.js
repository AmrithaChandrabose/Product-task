//1. import express
const express=require('express')
const productController=require('../controllers/productControllers')

const router=express.Router()

router.get('/api/Product',productController.getProduct)
router.get('/api/Product/:id',productController.getAProduct)
router.post('/api/Product',productController.addProduct)
router.put('/api/Product/:id',productController.updateProduct)
router.delete('/api/Product/:id',productController.deleteProduct)
// router.get('/api/Product/:id',productController.searchProduct)

module.exports=router