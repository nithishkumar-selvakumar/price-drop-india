import { detectPlatform } from './platformDetector';
import { parseAmazonUrl } from './parsers/amazonParser';
import { parseFlipkartUrl } from './parsers/flipkartParser';
import { parseCromaUrl } from './parsers/cromaParser';
import { parseRelianceUrl } from './parsers/relianceParser';

export function parseProductUrl(url: string) {
  const platform = detectPlatform(url);

  if (!platform) {
    throw new Error('Unsupported platform');
  }

  switch (platform) {
    case 'amazon':
      return { platform, ...parseAmazonUrl(url)! };

    case 'flipkart':
      return { platform, ...parseFlipkartUrl(url)! };

    case 'croma':
      return { platform, ...parseCromaUrl(url)! };

    case 'reliance':
      return { platform, ...parseRelianceUrl(url)! };

    default:
      throw new Error('Unknown platform');
  }
}
