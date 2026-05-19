import express from 'express';
import { bannerStatus, createBanner, deleteBanner, getBanner } from '../controllers/banner.controller.js';

const router = express.Router();

router.get('/', getBanner)

router.post('/', createBanner);

router.delete('/', deleteBanner);

router.get('/status', bannerStatus);

export default router;