import express from 'express';
const router = express.Router();
import { registerUser, loginUser, getMe } from '../controller/userController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').post(registerUser);
router.route('/login').post(loginUser);
router.get('/me', protect, getMe)

export default router;