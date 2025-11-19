import express from 'express';
import {
  createOrder,
  getOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/orderController';
import { protect, authorize } from '../middleware/auth';
import { USER_ROLES } from '../config/constants';

const router = express.Router();

router.use(protect);

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrder);


router.get(
  '/admin/all',
  authorize(USER_ROLES.ADMIN),
  getAllOrders
);
router.put(
  '/:id/status',
  authorize(USER_ROLES.ADMIN),
  updateOrderStatus
);

export default router;

