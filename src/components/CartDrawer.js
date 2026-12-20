"use client";

import { useEffect, useRef } from "react";
import { PACKS, rupees } from "@/data/products";
import { site } from "@/data/site";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { lines, total, open, setOpen, setQty } = useCart();
  const dialog = useRef(null);

  useEffect(() => {
    const d = dialog.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const left = site.freeShippingFrom - total;
  const checkout = `${site.shopify}/cart/${lines.map((l) => `${l.product.variantId}:${l.qty}`).join(",")}`;

  return (
    <dialog
      className="cart"
      ref={dialog}
      aria-labelledby="cart-title"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dialog.current && setOpen(false)}
    >
      <div className="cart-inner">
        <div className="cart-head">
          <h2 id="cart-title">Your cart</h2>
          <button className="text-link" type="button" onClick={() => setOpen(false)}>Close</button>
        </div>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <a className="button" href="/#shop" onClick={() => setOpen(false)}>See the products</a>
          </div>
        ) : (
          <>
            <div className="shipping">
              <p>{left > 0 ? `Add ${rupees(left)} more for free shipping.` : "Your order ships free."}</p>
              <div className="bar"><span style={{ transform: `scaleX(${Math.min(1, total / site.freeShippingFrom)})` }} /></div>
            </div>
            <ul className="cart-lines">
              {lines.map(({ product: p, qty }) => (
                <li key={p.handle}>
                  <img src={PACKS[p.packs[0]].src} alt="" width="56" height="98" />
                  <div>
                    <strong>{p.name}</strong>
                    <span>{p.size}</span>
                    <div className="qty">
                      <button type="button" aria-label={`Remove one ${p.name}`} onClick={() => setQty(p.handle, qty - 1)}>−</button>
                      <span aria-live="polite">{qty}</span>
                      <button type="button" aria-label={`Add one ${p.name}`} onClick={() => setQty(p.handle, qty + 1)}>+</button>
                    </div>
                  </div>
                  <div className="cart-price">
                    <strong>{rupees(p.price * qty)}</strong>
                    <button className="text-link" type="button" aria-label={`Remove ${p.name} from cart`} onClick={() => setQty(p.handle, 0)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-foot">
              <p><span>Subtotal</span><strong>{rupees(total)}</strong></p>
              <a className="button" href={checkout}>Go to checkout</a>
              <small>Shipping and taxes are worked out at checkout.</small>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
