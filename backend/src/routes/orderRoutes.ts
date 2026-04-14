import { Router } from 'express';
import { createOrder, getOrders, updateOrderStatus } from '../controllers/orderController';
import { authenticateJWT, restrictToRoles } from '../middlewares/auth';

const router = Router();

router.post('/', authenticateJWT, createOrder);
router.get('/', authenticateJWT, getOrders);
router.put('/:id/status', authenticateJWT, restrictToRoles('restaurant', 'rider', 'admin'), updateOrderStatus);

export default router;
