import { Router } from 'express';
import { 
  registerRestaurant, 
  getApprovedRestaurants, 
  getPendingRestaurants, 
  approveRestaurant,
  getRiders
} from '../controllers/restaurantController';
import { authenticateJWT, restrictToRoles } from '../middlewares/auth';

const router = Router();

// Public routes
router.post('/register', registerRestaurant);
router.get('/', getApprovedRestaurants); // only returns approved restaurants
router.get('/riders', authenticateJWT, getRiders); // Any authenticated user can see riders for assignment or contact

// Admin only routes
router.get('/pending', authenticateJWT, restrictToRoles('admin'), getPendingRestaurants);
router.put('/:id/approve', authenticateJWT, restrictToRoles('admin'), approveRestaurant);

export default router;
