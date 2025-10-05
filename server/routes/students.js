import express from 'express';

import { studentLogin, studentSignup } from '../controllers/auth.js'

const router = express.Router();

router.post('/signup', studentSignup)
router.post('/login', studentLogin)

export default router