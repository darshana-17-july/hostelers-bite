import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, ShoppingBag, User, X, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About Doctors" },
  { href: "/ayurveda-hub", label: "Nutrition Hub" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { cartCount, setIsCartOpen, user, promoConfig, setIsOfferPopupOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6dfd2] bg-[#faf7f2]/95 backdrop-blur-md">
      <div className="bg-[#1e4631] px-4 py-1.5 text-center text-xs font-medium tracking-wide text-[#f6efe2]">
        <button
          type="button"
          onClick={() => setIsOfferPopupOpen(true)}
          className="inline-flex flex-wrap items-center justify-center gap-1.5 hover:underline"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#e6b655]" />
          Healthy Bites, Happy Lives! 🌿 • Free Delivery above ₹499
          {promoConfig.enabled && (
            <>
              {" "}
              • Use code{" "}
              <span className="rounded bg-white/15 px-1.5 py-0.5 font-semibold text-white">
                {promoConfig.couponCode}
              </span>{" "}
              for {promoConfig.discountPercent}% Off
            </>
          )}
        </button>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src="/images/logo.jpg"
            alt="Hosteler's Bite Official Logo"
            className="h-11 w-auto rounded-lg bg-white p-0.5 shadow-xs transition-transform group-hover:scale-105 sm:h-12"
          />
          <div className="leading-tight">
            <span className="font-display block text-xl font-bold tracking-tight text-[#1e4631] sm:text-2xl">
              Hosteler&apos;s Bite
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b86b35]">
              Wholesome Everyday Nutrition
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-[#1e4631] underline decoration-[#b86b35] decoration-2 underline-offset-8"
                    : "text-[#56625a] hover:text-[#1e4631]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/account"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd7c8] bg-white px-3 py-2 text-xs font-semibold text-[#1c231f] transition hover:border-[#1e4631] hover:text-[#1e4631]"
            aria-label="My Account and Orders"
          >
            <User className="h-4 w-4 text-[#1e4631]" />
            <span className="hidden sm:inline">
              {user?.displayName ? user.displayName.split(" ")[0] : "My Account"}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#153323]"
            aria-label="Open Cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d49b35] px-1.5 text-[11px] font-bold text-[#1c231f]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfd7c8] bg-white text-[#1c231f] md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e6dfd2] bg-[#faf7f2] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#1e4631] text-white"
                      : "text-[#1c231f] hover:bg-[#efe8dc]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/account"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#1c231f] hover:bg-[#efe8dc]"
            >
              My Account &amp; Order Tracking
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#b86b35] hover:bg-[#efe8dc]"
            >
              Store &amp; Firebase Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
