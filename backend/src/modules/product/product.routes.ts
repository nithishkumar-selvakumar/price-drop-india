import { Router } from 'express';
import { parseProduct } from '../controllers/product.controller';

const router = Router();

router.post('/parse', parseProduct);

export default router;
