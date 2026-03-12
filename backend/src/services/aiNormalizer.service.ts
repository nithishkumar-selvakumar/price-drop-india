import { callAI } from '../helper/ai.Helper';

export type NormalizedProduct = {
  brand: string | null;
  model: string | null;
  variant: string | null;
  color: string | null;
  category: string | null;
  normalizedName: string;
  metadata: Record<string, any>;
};

export async function normalizeWithAI(
  title: string,
): Promise<NormalizedProduct> {
  const prompt = `
    Extract structured product information from the title.

    Title:
    "${title}"

    Return ONLY valid JSON.

    Fields:
    brand
    model
    variant
    color
    category
    normalizedName
    metadata

    Rules:
    - normalizedName lowercase
    - remove marketing words (best, new, latest, offer)
    - category should be generic (smartphone, shoes, laptop, refrigerator etc)
    - metadata should include any additional attributes found
    - if a field is missing return null
`;

  const aiResponse = await callAI({ prompt });

  if (!aiResponse) {
    throw new Error('AI response is null or empty');
  }

  return JSON.parse(aiResponse);
}
