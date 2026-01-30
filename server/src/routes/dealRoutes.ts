import express from 'express';
import { getDeals, getDealById, seedDeals } from '../controllers/dealController';

const router = express.Router();

router.get('/', getDeals);
router.get('/seed', seedDeals); // Development only
router.get('/:id', getDealById);

export default router;
