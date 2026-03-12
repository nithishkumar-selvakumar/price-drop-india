export function parseFlipkartUrl(url: string) {
  const match = url.match(/\/p\/([a-zA-Z0-9]+)/);

  if (!match) return null;

  const productId = match[1];

  return {
    productId,
    canonicalUrl: url.split('?')[0],
  };
}
