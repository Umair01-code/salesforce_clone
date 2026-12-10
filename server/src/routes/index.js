import { Router } from 'express';
import mongoose from 'mongoose';
import { createRateLimiter } from '../middleware/rateLimit.js';
import authRoutes from './authRoutes.js';
import chatRoutes from './chatRoutes.js';
import crmRoutes from './crmRoutes.js';
import customerStoryRoutes from './customerStoryRoutes.js';
import eventRoutes from './eventRoutes.js';
import faqRoutes from './faqRoutes.js';
import formCampaignRoutes from './formCampaignRoutes.js';
import industryRoutes from './industryRoutes.js';
import leadRoutes from './leadRoutes.js';
import pageContentRoutes from './pageContentRoutes.js';
import pricingRoutes from './pricingRoutes.js';
import productRoutes from './productRoutes.js';
import resourceRoutes from './resourceRoutes.js';
import searchRoutes from './searchRoutes.js';

const router = Router();

const leadLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 40,
  message: 'Too many form submissions. Please try again in a few minutes.',
});

router.get('/health', (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    message: databaseConnected
      ? 'Salesforce clone API is running'
      : 'Salesforce clone API is degraded',
    data: {
      status: databaseConnected ? 'ok' : 'degraded',
      database: databaseConnected ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    },
  });
});

router.use('/auth', authRoutes);
router.use('/crm', crmRoutes);
router.use('/leads', leadLimiter, leadRoutes);
router.use('/customer-stories', customerStoryRoutes);
router.use('/events', eventRoutes);
router.use('/products', productRoutes);
router.use('/pricing', pricingRoutes);
router.use('/resources', resourceRoutes);
router.use('/industries', industryRoutes);
router.use('/pages', pageContentRoutes);
router.use('/faqs', faqRoutes);
router.use('/forms', leadLimiter, formCampaignRoutes);
router.use('/search', searchRoutes);
router.use('/chat', chatRoutes);

export default router;
