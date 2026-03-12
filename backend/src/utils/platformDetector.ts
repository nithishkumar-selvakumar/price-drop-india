export type Platform = 'amazon' | 'flipkart' | 'croma' | 'reliance';

export function detectPlatform(url: string): Platform | null {
  const hostname = new URL(url).hostname;

  if (hostname.includes('amazon')) return 'amazon';
  if (hostname.includes('flipkart')) return 'flipkart';
  if (hostname.includes('croma')) return 'croma';
  if (hostname.includes('reliancedigital')) return 'reliance';
  if (hostname.includes('jiomart')) return 'reliance';

  return null;
}
