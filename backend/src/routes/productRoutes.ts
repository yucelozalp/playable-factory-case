import express from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  bulkUpdateProducts,
  getFeaturedProducts,
} from '../controllers/productController';
import { protect, authorize } from '../middleware/auth';
import { USER_ROLES } from '../config/constants';

const router = express.Router();

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/:id', getProduct);
router.post('/', protect, authorize(USER_ROLES.ADMIN), createProduct);
router.put('/:id', protect, authorize(USER_ROLES.ADMIN), updateProduct);
router.delete('/:id', protect, authorize(USER_ROLES.ADMIN), deleteProduct);
router.post('/bulk-update', protect, authorize(USER_ROLES.ADMIN), bulkUpdateProducts);

export default router;

