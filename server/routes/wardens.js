import express from 'express';

import { wardenLogin, wardenSignup } from '../controllers/auth.js'

const router = express.Router();

router.post('/signup', wardenSignup)
router.post('/login', wardenLogin)

export default router