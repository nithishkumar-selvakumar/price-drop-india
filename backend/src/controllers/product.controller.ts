import { Request, Response } from 'express';
import { parseProductUrl } from '../utils/urlParser';
import { normalizeProduct } from '../services/productNormalizer.service';

export async function parseProduct(req: Request, res: Response) {
  const { url } = req.body;

  const parsed = parseProductUrl(url);

  // fake scraped title for now
  const scrapedTitle = 'Apple iPhone 15 (Black, 128 GB)';

  const normalized = await normalizeProduct(scrapedTitle);

  res.json({
    parsed,
    normalized,
  });
}
