const express = require('express');
const {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

const { protect, authorize } = require('../middleware/auth');
const { validateProduct } = require('../middleware/validator');

const router = express.Router();

router.route('/')
    .get(getProducts)
    .post(protect, authorize('admin'), validateProduct, createProduct);

router.route('/:id')
    .get(getProduct)
    .put(protect, authorize('admin'), validateProduct, updateProduct)
    .delete(protect, authorize('admin'), deleteProduct);

module.exports = router;
