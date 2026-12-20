"use client";

import { fullName } from "@/data/products";
import { useCart } from "./CartProvider";

export default function AddToCart({ product, qty = 1 }) {
  const { add } = useCart();
  return (
    <button className="button" type="button" aria-label={`Add ${fullName(product)} to cart`} onClick={() => add(product.handle, qty)}>
      Add to cart
    </button>
  );
}
