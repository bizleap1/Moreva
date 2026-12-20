"use client";

import { useState } from "react";
import { rupees } from "@/data/products";
import AddToCart from "./AddToCart";

export default function ProductBuy({ product }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="buy">
      <strong className="buy-price">{rupees(product.price * qty)}</strong>
      <div className="qty">
        <button type="button" aria-label="One less" disabled={qty === 1} onClick={() => setQty(qty - 1)}>−</button>
        <span aria-live="polite">{qty}</span>
        <button type="button" aria-label="One more" disabled={qty === 20} onClick={() => setQty(qty + 1)}>+</button>
      </div>
      <AddToCart product={product} qty={qty} />
    </div>
  );
}
