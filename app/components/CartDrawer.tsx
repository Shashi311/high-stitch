"use client";

import { useCartContext } from "@/context/CartContext";

export default function CartDrawer() {
  const { isOpen, closeCart } = useCartContext();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      
      <div
        className={`fixed top-0 right-0 h-full w-[380px] bg-white shadow-xl 
        transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-5 border-b">
          <h2 className="font-semibold text-lg">Cart</h2>
        </div>
        <div className="p-5 text-gray-500 text-sm">
          Cart content will be wired when brand/products flow is ready.
        </div>
      </div>
    </>
  );
}
