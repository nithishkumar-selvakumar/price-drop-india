export function parseAmazonUrl(url: string) {
  const match =
    url.match(/\/dp\/([A-Z0-9]+)/) || url.match(/\/gp\/product\/([A-Z0-9]+)/);

  if (!match) return null;

  const productId = match[1];

  return {
    productId,
    canonicalUrl: `https://www.amazon.in/dp/${productId}`,
  };
}
