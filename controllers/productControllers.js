//1. import model
const product = require('../models/productModels')

//2. get all products
exports.getProduct = async (req, res) => {
    try {
        const allProducts = await product.find()
        res.status(200).json({ Message: "All Products", allProducts })
    } catch (err) {
        res.status(500).json({ Message: "Server error",err })
    }
}


//3. get a product
exports.getAProduct = async (req, res) => {
    const { id } = req.params
    try {
        const Product = await product.findOne({ id })
        res.status(200).json({ Message: "Get a product", Product })
    } catch (err) {
        res.status(500).json({ Message: "Server error",err })
    }
}

// 4. add a product
exports.addProduct = async (req, res) => {
    try {
        const newProduct = await product.create(req.body)

        res.status(201).json({ Message: "Add new product", newProduct })
    } catch (err) {
        res.status(500).json({ Message: "Server error" + err })
    }
}


// 5. update a product
exports.updateProduct = async (req, res) => {
        const { id } = req.params
     try {
        const Product = await product.findByIdAndUpdate(id,req.body,{new:true})
        res.status(200).json({ Message: "Update a product", Product })
    } catch (err) {
        res.status(500).json({ Message: "Server error"+err })
    }
}

// 5. DELETE a product
exports.deleteProduct = async (req, res) => {
        const { id } = req.params
     try {
        const Product = await product.findByIdAndDelete(id)
        res.status(200).json({ Message: "Delete a product", Product })
    } catch (err) {
        res.status(500).json({ Message: "Server error" +err })
    }
}

// 6. SEARCH a product
// exports.searchProduct = async (req, res) => {
//         const { id } = req.params
//      try {
//         const Product = await product.findById(id)
//         res.status(200).json({ Message: "Search a product", Product })
//     } catch (err) {
//         res.status(500).json({ Message: "Not found" , err })
//     }
// }
