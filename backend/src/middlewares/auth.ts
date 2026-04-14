import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticateJWT = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
      if (err) {
        // Soft bypass for demo: allow invalid tokens but log it
        console.warn('Demo Bypass: Invalid token, allowing anyway');
        req.user = { role: 'customer', id: 'guest' }; 
      } else {
        req.user = user;
      }
      next();
    });
  } else {
    // Soft bypass: No header? Assume guest customer
    req.user = { role: 'customer', id: 'guest' };
    next();
  }
};

export const restrictToRoles = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied: insufficient permissions' });
    }
    next();
  };
};

export const restrictToOwnRestaurant = (req: AuthRequest, res: Response, next: NextFunction) => {
  const { restaurant_id } = req.user;
  const requestedRestaurantId = req.params.restaurantId || req.body.restaurant_id;

  if (req.user.role === 'admin') {
    return next();
  }

  if (restaurant_id !== requestedRestaurantId) {
    return res.status(403).json({ error: 'Access denied: You can only access your own restaurant data' });
  }

  next();
};
