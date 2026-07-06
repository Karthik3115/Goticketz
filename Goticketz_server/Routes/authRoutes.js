import express from 'express';
import { register, login, logout, getCurrentUser, updateProfile } from '../Controller/authController.js';
import { verifyToken } from '../Middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', verifyToken, getCurrentUser);
router.put('/profile', verifyToken, updateProfile);

export default router;
