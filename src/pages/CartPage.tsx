import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    couponCode,
    applyCoupon,
    removeCoupon,
    discountAmount,
    deliveryFee,
    cartTotal,
    promoConfig,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#f2ece1] text-[#1e4631]">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <h1 className="font-display mt-5 text-4xl font-bold text-[#1c231f]">
          Your Cart Is Empty
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#56625a]">
          Looks like you haven&apos;t added any healthy hostel bites yet. Explore
          our roasted makhana, ragi laddoos, and survival combo boxes.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#153323]"
        >
          Browse Healthy Snacks
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold text-[#1c231f]">
        Your Shopping Cart
      </h1>
      <p className="mt-1 text-sm text-[#56625a]">
        Review your items, apply student promo codes, and proceed to UPI or COD checkout.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {cart.map((item) => (
            <div
              key={item.key}
              className="flex flex-col gap-4 rounded-3xl border border-[#e6dfd2] bg-white p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <Link
                  to={`/shop/${item.slug}`}
                  className="font-display text-2xl font-bold text-[#1c231f] hover:text-[#1e4631]"
                >
                  {item.name}
                </Link>
                <p className="text-xs font-medium text-[#56625a]">
                  {item.packLabel}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-base font-bold text-[#1e4631]">
                    ₹{item.price}
                  </span>
                  <span className="text-xs text-[#8a948d] line-through">
                    ₹{item.mrp}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="inline-flex items-center rounded-full border border-[#d7ccb8] bg-[#faf7f2]">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, item.quantity - 1)}
                    className="p-2 text-[#1c231f] hover:text-[#1e4631]"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, item.quantity + 1)}
                    className="p-2 text-[#1c231f] hover:text-[#1e4631]"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <p className="min-w-16 text-right text-base font-extrabold text-[#1c231f]">
                  ₹{item.price * item.quantity}
                </p>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.key)}
                  className="rounded-full p-2 text-[#8a948d] hover:bg-[#f2ece1] hover:text-red-600"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-[#1c231f]">
              Order Summary
            </h2>

            <form onSubmit={handleApplyCoupon} className="mt-4">
              <label className="text-xs font-bold uppercase tracking-wider text-[#56625a]">
                Promo Code
              </label>
              <div className="mt-1.5 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#56625a]" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={`Try ${promoConfig.couponCode}`}
                    className="w-full rounded-full border border-[#d7ccb8] bg-[#faf7f2] py-2 pl-9 pr-3 text-xs font-semibold uppercase text-[#1c231f] focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#1e4631] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153323]"
                >
                  Apply
                </button>
              </div>
              {couponFeedback && (
                <p
                  className={`mt-1.5 text-xs font-medium ${
                    couponFeedback.ok ? "text-[#1e4631]" : "text-[#b86b35]"
                  }`}
                >
                  {couponFeedback.message}
                </p>
              )}
              {couponCode && (
                <div className="mt-2 flex items-center justify-between rounded-xl bg-[#f2ece1] px-3 py-1.5 text-xs">
                  <span className="font-bold text-[#1e4631]">
                    Applied: {couponCode}
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="font-semibold text-[#b86b35] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="mt-6 space-y-2.5 border-t border-[#efe8dc] pt-4 text-sm">
              <div className="flex justify-between text-[#56625a]">
                <span>Items Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between font-semibold text-[#1e4631]">
                  <span>Coupon Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#56625a]">
                <span>Shipping</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#efe8dc] pt-3 text-lg font-extrabold text-[#1c231f]">
                <span>Payable Total</span>
                <span>₹{cartTotal}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1e4631] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#153323]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#56625a]">
              <ShieldCheck className="h-4 w-4 text-[#1e4631]" />
              Online UPI/Cards &amp; Cash on Delivery supported
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
