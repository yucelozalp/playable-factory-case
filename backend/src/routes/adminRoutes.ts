import express from 'express';
import {
  getDashboardStats,
  getCustomers,
  getCustomerDetails,
} from '../controllers/adminController';
import { protect, authorize } from '../middleware/auth';
import { USER_ROLES } from '../config/constants';

const router = express.Router();

router.use(protect);
router.use(authorize(USER_ROLES.ADMIN));

router.get('/dashboard', getDashboardStats);
router.get('/customers', getCustomers);
router.get('/customers/:id', getCustomerDetails);

export default router;

