import { getCartDetails } from "@/lib/getCartDetails";

export default async function CartPage() {
  const cart = await getCartDetails();
  const cartTotal = cart.reduce(
    (sum: any, item: any) => sum + item.lineTotal,
    0,
  );

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white text-black">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      <div className="space-y-6">
        {cart.map((item: any, index: any) => (
          <div key={index} className="flex items-start border-b pb-6">
            {/* IMAGE */}
            <img
              src={item.variantImage || item.productImage}
              className="w-28 h-28 object-cover rounded-md mr-6"
            />

            {/* DETAILS */}
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{item.productTitle}</h2>

              {/* Variant title */}
              <p className="text-gray-600">Variant: {item.variantTitle}</p>

              {/* Personalization */}
              {item.personalization && (
                <div className="mt-3 bg-gray-100 p-3 rounded text-sm text-gray-800">
                  <p className="font-semibold">Personalization Data:</p>
                  <pre className="text-xs mt-2 bg-gray-200 p-2 rounded overflow-x-auto">
                    {JSON.stringify(item.personalization, null, 2)}
                  </pre>
                </div>
              )}

              {/* Qty UI */}
              <div className="flex items-center gap-4 mt-2">
                {/* Decrease */}
                <form action="/api/actions/cart-decrease" method="POST">
                  <input
                    type="hidden"
                    name="variantId"
                    value={item.variantId}
                  />
                  <button className="px-3 py-1 border rounded">-</button>
                </form>

                {/* Quantity */}
                <span className="font-semibold">{item.quantity}</span>

                {/* Increase */}
                <form action="/api/actions/cart-increase" method="POST">
                  <input
                    type="hidden"
                    name="variantId"
                    value={item.variantId}
                  />
                  <button className="px-3 py-1 border rounded">+</button>
                </form>
              </div>

              {/* Pricing */}
              <p className="mt-3 text-gray-700">
                Unit Price: {item.variantPrice.amount}{" "}
                {item.variantPrice.currencyCode}
              </p>

              <p className="font-semibold">
                Line Total: {item.lineTotal.toFixed(2)}
              </p>
            </div>

            {/* REMOVE BUTTON */}

            <form
              action="/api/actions/cart-remove"
              method="POST"
              className="text-red-500 text-xl ml-4"
            >
              <input type="hidden" name="variantId" value={item.variantId} />
              <button className="text-red-600 text-lg font-bold">×</button>
            </form>
          </div>
        ))}
      </div>

      {/* CART TOTAL */}
      {cart.length > 0 && (
        <div className="mt-8 border-t pt-6">
          <p className="text-xl font-bold">
            Cart Total: {cartTotal.toFixed(2)}
          </p>
          <form
            action="/api/actions/cart-checkout"
            method="POST"
            className="mt-8"
          >
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
              Checkout
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
