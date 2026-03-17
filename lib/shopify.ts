export async function shopifyFetch(query: string, variables: Record<string, unknown> = {}) {
  const endpoint = process.env.SHOPIFY_STOREFRONT_API_ENDPOINT;
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_PUBLIC_TOKEN!;

  if (!endpoint || !token) {
    throw new Error("env is not defined");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
  });

  return res.json();
}
