import express from 'express'
import { verifyToken } from '../controllers/authRoutes.controller.js';
import { userProfile } from '../controllers/user.controller.js';

const router = express.Router();

router.get('/home', verifyToken, userProfile);

export default router;