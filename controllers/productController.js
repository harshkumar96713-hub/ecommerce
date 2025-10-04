const Product = require("../models/Product");
const sampleProducts = require("../data/sampleProducts");

// Seed sample products
const insertSampleProducts = async (req, res) => {
  try {
    const products = await Product.insertMany(sampleProducts);
    res.status(201).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get products by category
const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get product variants by ID
const getProductVariants = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id, { name: 1, variants: 1, _id: 0 });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  insertSampleProducts,
  getAllProducts,
  getProductsByCategory,
  getProductVariants,
};
