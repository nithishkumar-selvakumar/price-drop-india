import { Express } from 'express';
import productRoutes from './modules/product/product.routes';

export function registerRoutes(app: Express) {
  app.use('/products', productRoutes);
}
