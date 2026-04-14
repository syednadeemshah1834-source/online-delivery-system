import { Router } from 'express';
import { getRestaurantMenu, addMenuItem, updateMenuItem } from '../controllers/menuController';
import { authenticateJWT, restrictToRoles } from '../middlewares/auth';

const router = Router();

// Public: Get menu for a restaurant
router.get('/:restaurantId', getRestaurantMenu);

// Restaurant only: Manage their menu
router.post('/', authenticateJWT, restrictToRoles('restaurant'), addMenuItem);
router.put('/:itemId', authenticateJWT, restrictToRoles('restaurant'), updateMenuItem);

export default router;
