import { cookies } from "next/headers";
import { shopifyFetch } from "./shopify";

export async function getCartDetails() {
  // 1. Read cookie
  const cookieStore = await cookies();
  const cartCookie = cookieStore.get("localCart")?.value || "[]";
  const cart = JSON.parse(cartCookie);

  if (cart.length === 0) return [];

  // 2. Extract variant IDs
  const variantIds = cart.map((item: any) => item.variantId);

  // 3. Shopify GraphQL Query
  const query = `
    query GetCartItems($ids: [ID!]!) {
      nodes(ids: $ids) {
        ... on ProductVariant {
          id
          title
          price {
            amount
            currencyCode
          }
          image {
            url
          }
          product {
            title
            handle
            featuredImage {
              url
            }
          }
        }
      }
    }
  `;

  const { data } = await shopifyFetch(query, { ids: variantIds });

  const nodes = data.nodes;

  // 4. Merge cookie + Shopify data
  const result = cart.map((item: any) => {
    const shopifyVariant = nodes.find((v: any) => v?.id === item.variantId);

    if (!shopifyVariant) return null;

    const priceNumber = Number(shopifyVariant.price.amount);
    const lineTotal = priceNumber * item.quantity;

    return {
      ...item, // variantId, quantity, personalization

      // Shopify product info
      productTitle: shopifyVariant.product.title,
      productHandle: shopifyVariant.product.handle,
      productImage: shopifyVariant.product.featuredImage?.url,

      // Shopify variant info
      variantTitle: shopifyVariant.title,
      variantPrice: shopifyVariant.price,
      variantImage: shopifyVariant.image?.url,

      // computed
      lineTotal,
    };
  });

  return result.filter(Boolean); // remove nulls
}
