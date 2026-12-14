import { Link, useLocation } from "react-router-dom";
import { BookOpen, Home, ShoppingBag, Store, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function MobileBottomNav() {
  const { pathname } = useLocation();
  const { cartCount, setIsCartOpen } = useStore();

  const items = [
    { href: "/", label: "Home", icon: Home },
    { href: "/shop", label: "Shop", icon: Store },
    { href: "/ayurveda-hub", label: "Hub", icon: BookOpen },
    { href: "/account", label: "Orders", icon: User },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e6dfd2] bg-[#faf7f2]/95 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-5 items-center py-1.5">
        {items.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold ${
                active ? "text-[#1e4631]" : "text-[#56625a]"
              }`}
            >
              <item.icon
                className={`h-5 w-5 ${active ? "text-[#1e4631]" : "text-[#56625a]"}`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold text-[#1e4631]"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b86b35] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>
      </div>
    </nav>
  );
}
