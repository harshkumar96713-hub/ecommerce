const express = require("express");
const router = express.Router();
const {
  insertSampleProducts,
  getAllProducts,
  getProductsByCategory,
  getProductVariants,
} = require("../controllers/productController");

// Seed sample products
router.post("/seed", insertSampleProducts);

// Get all products
router.get("/", getAllProducts);

// Get products by category
router.get("/category/:category", getProductsByCategory);

// Get product variants by ID
router.get("/:id/variants", getProductVariants);

module.exports = router;
