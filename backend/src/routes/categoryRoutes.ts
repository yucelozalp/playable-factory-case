import express from 'express';
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController';
import { protect, authorize } from '../middleware/auth';
import { USER_ROLES } from '../config/constants';

const router = express.Router();

router.get('/', getCategories);
router.get('/:id', getCategory);
router.post('/', protect, authorize(USER_ROLES.ADMIN), createCategory);
router.put('/:id', protect, authorize(USER_ROLES.ADMIN), updateCategory);
router.delete('/:id', protect, authorize(USER_ROLES.ADMIN), deleteCategory);

export default router;

