const Product = require("../models/product.model");

// Create Product
const createProduct = async (productData) => {
    return await Product.create(productData);
};

// Get All Products
const getAllProducts = async () => {
    return await Product.find();
};

// Get Product By ID
const getProductById = async (id) => {
    return await Product.findById(id);
};

// Update Product
const updateProductById = async (id, data) => {
    return await Product.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete Product
const deleteProductById = async (id) => {
    return await Product.findByIdAndDelete(id);
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProductById,
    deleteProductById
};