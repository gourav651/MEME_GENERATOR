import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createOrder, getMyOrders, getOrderById, markOrderPaidByIntent } from '../controllers/order.controller.js';

const router = Router();

router.post('/', requireAuth, createOrder);
router.get('/mine', requireAuth, getMyOrders);
router.get('/:id', requireAuth, getOrderById);
router.post('/mark-paid', requireAuth, markOrderPaidByIntent);

export default router;