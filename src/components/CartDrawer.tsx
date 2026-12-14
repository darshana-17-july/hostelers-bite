import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    deliveryFee,
    discountAmount,
    cartTotal,
    couponCode,
  } = useStore();

  if (!isCartOpen) return null;

  const freeShippingRemaining = Math.max(0, 499 - (cartSubtotal - discountAmount));
  const progressPct = Math.min(100, Math.round(((cartSubtotal - discountAmount) / 499) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#faf7f2] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e6dfd2] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#1e4631]" />
            <h2 className="font-display text-2xl font-bold text-[#1c231f]">
              Your Wellness Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="rounded-full p-2 text-[#56625a] hover:bg-[#f2ece1] hover:text-[#1c231f]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#e6dfd2] bg-[#f2ece1] px-5 py-3">
          <p className="text-xs font-medium text-[#1c231f]">
            {freeShippingRemaining === 0 ? (
              <span className="font-semibold text-[#1e4631]">
                🎉 Yay! Your order qualifies for FREE Hostel Delivery.
              </span>
            ) : (
              <>
                Add <span className="font-bold text-[#b86b35]">₹{freeShippingRemaining}</span>{" "}
                more for <span className="font-semibold">FREE Delivery</span>
              </>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd7c8]">
            <div
              className="h-full rounded-full bg-[#1e4631] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#efe8dc] text-[#1e4631]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-[#1c231f]">
                Your cart is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#56625a]">
                Stock your hostel desk with roasted makhana, ragi laddoos, and doctor-crafted herbal kadha.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#153323]"
              >
                Explore Healthy Snacks
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {cart.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3.5 rounded-2xl border border-[#e6dfd2] bg-white p-3.5 shadow-2xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/shop/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-sm font-semibold text-[#1c231f] hover:text-[#1e4631]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#56625a]">{item.packLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="text-[#8a948d] hover:text-red-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#dfd7c8] bg-[#faf7f2]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="p-1.5 text-[#1c231f] hover:text-[#1e4631]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="p-1.5 text-[#1c231f] hover:text-[#1e4631]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-[#1c231f]">
                          ₹{item.price * item.quantity}
                        </span>
                        <span className="ml-1.5 text-xs text-[#8a948d] line-through">
                          ₹{item.mrp * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#e6dfd2] bg-white px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#56625a]">
                <span>Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between font-medium text-[#1e4631]">
                  <span>Discount ({couponCode})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#56625a]">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#efe8dc] pt-2 text-base font-bold text-[#1c231f]">
                <span>Total</span>
                <span>₹{cartTotal}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-[#1e4631] px-4 py-2.5 text-xs font-semibold text-[#1e4631] transition hover:bg-[#f2ece1]"
              >
                View Full Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1e4631] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#153323]"
              >
                Checkout
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#56625a]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#1e4631]" />
              UPI, Cards &amp; Cash on Delivery (COD) Available
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
