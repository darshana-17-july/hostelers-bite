import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check, Copy, Sparkles, Tag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const SESSION_DISMISS_KEY = "hostelers_bite_popup_dismissed_v1";

export function OfferPopupModal() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    promoConfig,
    isOfferPopupOpen,
    setIsOfferPopupOpen,
    applyCoupon,
    showToast,
  } = useStore();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!promoConfig.enabled || pathname.startsWith("/admin")) return;
    try {
      if (sessionStorage.getItem(SESSION_DISMISS_KEY) === "1") return;
    } catch {
      // Ignore
    }

    const timer = setTimeout(() => {
      setIsOfferPopupOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [promoConfig.enabled, pathname, setIsOfferPopupOpen]);

  const handleClose = () => {
    setIsOfferPopupOpen(false);
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, "1");
    } catch {
      // Ignore
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(promoConfig.couponCode);
    setCopied(true);
    showToast(`Copied coupon ${promoConfig.couponCode}`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClaimOffer = () => {
    const res = applyCoupon(promoConfig.couponCode);
    showToast(res.message);
    handleClose();
    navigate("/shop");
  };

  if (!isOfferPopupOpen || !promoConfig.enabled) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#e6dfd2] bg-[#faf7f2] shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close offer popup"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1c231f] shadow-xs hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top Accent Banner */}
        <div className="bg-[#1e4631] px-6 pb-6 pt-7 text-center text-white">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#d49b35] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#153323]">
            <Sparkles className="h-3.5 w-3.5" />
            {promoConfig.badgeText}
          </div>

          <p className="font-display mt-3 text-5xl font-bold text-[#d49b35]">
            {promoConfig.discountPercent}% OFF
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold leading-snug text-white sm:text-3xl">
            {promoConfig.title}
          </h2>
        </div>

        {/* Body */}
        <div className="p-6 text-center">
          <p className="text-sm leading-relaxed text-[#56625a]">
            {promoConfig.subtitle}
          </p>

          {promoConfig.minOrder > 0 && (
            <p className="mt-2 text-xs font-semibold text-[#b86b35]">
              Valid on orders above ₹{promoConfig.minOrder}
            </p>
          )}

          {/* Coupon Box */}
          <div className="mt-5 flex items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#1e4631]/40 bg-white px-4 py-3">
            <div className="flex items-center gap-2 text-left">
              <Tag className="h-4 w-4 text-[#b86b35]" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#56625a]">
                  Use Coupon Code
                </p>
                <p className="text-base font-extrabold tracking-widest text-[#1e4631]">
                  {promoConfig.couponCode}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f2ece1] px-3.5 py-2 text-xs font-bold text-[#1e4631] hover:bg-[#e5dccb]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={handleClaimOffer}
              className="w-full rounded-full bg-[#1e4631] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#153323]"
            >
              Apply {promoConfig.couponCode} &amp; Shop Now
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="py-1.5 text-xs font-semibold text-[#56625a] hover:text-[#1c231f]"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
