import { normalizeWithAI } from '../../integrations/ai/aiNormalizer.service';

export async function normalizeProduct(title: string) {
  const lower = title.toLowerCase();

  if (lower.includes('iphone')) {
    const storageMatch = title.match(/(\d{2,3}\s?GB)/i);

    return {
      brand: 'Apple',
      model: 'iPhone',
      variant: storageMatch?.[1],
      category: 'smartphone',
      normalizedName: title.toLowerCase(),
    };
  }

  return normalizeWithAI(title);
}
