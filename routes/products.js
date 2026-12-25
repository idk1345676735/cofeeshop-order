const express = require('express');

const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productsController');

const validateProduct =
  require('../middleware/productValidation');

const {
  requireAdmin
} = require('../middleware/adminAuth');

const productRouter = express.Router();

productRouter.get(
  '/',
  getProducts
);

productRouter.post(
  '/',
  requireAdmin,
  validateProduct,
  createProduct
);

productRouter.put(
  '/:id',
  requireAdmin,
  validateProduct,
  updateProduct
);

productRouter.delete(
  '/:id',
  requireAdmin,
  deleteProduct
);

module.exports = productRouter;
