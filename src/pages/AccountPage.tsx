import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  CreditCard,
  LogIn,
  LogOut,
  MapPin,
  Package,
  RotateCcw,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Order, OrderStatus } from "@/types";

const TRACKING_STEPS: OrderStatus[] = [
  "Confirmed",
  "Quality Checked",
  "Dispatched",
  "Out for Delivery",
  "Delivered",
];

export function AccountPage() {
  const {
    orders,
    products,
    addToCart,
    user,
    firebaseReady,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    logout,
  } = useStore();

  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  const handleReorder = (order: Order) => {
    order.items.forEach((item) => {
      const product = products.find(
        (p) => p.id === item.productId || p.slug === item.slug
      );
      if (product) {
        addToCart(product, item.packLabel, item.price, item.price, item.quantity);
      }
    });
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (authMode === "login") {
        await loginWithEmail(email, password);
      } else {
        await signupWithEmail(name, email, password);
      }
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Authentication failed."
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <div className="rounded-[2rem] border border-[#e6dfd2] bg-[#f2ece1] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1e4631] text-white">
              <User className="h-8 w-8" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                {user
                  ? "Verified Firebase Account"
                  : firebaseReady
                  ? "Guest Preview (Sign in below)"
                  : "Hosteler's Bite Member (Demo Mode)"}
              </p>
              <h1 className="font-display text-3xl font-bold text-[#1c231f] sm:text-4xl">
                {user?.displayName || "Rohan Kulkarni"}
              </h1>
              <p className="text-xs text-[#56625a]">
                {user?.email || "rohan.k@college.edu.in • +91 98204 51290"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl bg-white px-5 py-3 text-center">
              <p className="text-xs text-[#56625a]">Total Orders</p>
              <p className="text-xl font-extrabold text-[#1e4631]">
                {orders.length}
              </p>
            </div>
            <div className="rounded-2xl bg-white px-5 py-3 text-center">
              <p className="text-xs text-[#56625a]">Total Spent</p>
              <p className="text-xl font-extrabold text-[#1c231f]">
                ₹{totalSpent}
              </p>
            </div>
            {user && (
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1e4631] bg-white px-4 py-2.5 text-xs font-bold text-[#1e4631] hover:bg-[#faf7f2]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Orders & Live Tracking */}
        <div className="space-y-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl font-bold text-[#1c231f]">
              My Orders &amp; Live Tracking
            </h2>
            <Link
              to="/shop"
              className="text-xs font-bold text-[#1e4631] hover:underline"
            >
              + Order More Snacks
            </Link>
          </div>

          {orders.map((order) => {
            const currentStepIdx = Math.max(
              0,
              TRACKING_STEPS.indexOf(order.status)
            );
            return (
              <div
                key={order.id}
                className="rounded-3xl border border-[#e6dfd2] bg-white p-6 shadow-2xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f2ece1] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-base font-extrabold text-[#1c231f]">
                        Order #{order.id}
                      </span>
                      <span className="rounded-full bg-[#1e4631]/10 px-3 py-0.5 text-xs font-bold text-[#1e4631]">
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#56625a]">
                      Placed on {order.createdAt} • Tracking ID:{" "}
                      <strong className="text-[#1c231f]">
                        {order.trackingId}
                      </strong>
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-lg font-extrabold text-[#1c231f]">
                      ₹{order.total}
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#b86b35]">
                      <CreditCard className="h-3.5 w-3.5" />
                      {order.paymentStatus}
                    </p>
                    {order.utrNumber && (
                      <p className="text-[11px] font-medium text-[#56625a]">
                        UTR: {order.utrNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Tracking Progress Bar */}
                <div className="mt-5 rounded-2xl bg-[#faf7f2] p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#1e4631]">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="h-4 w-4" />
                      {order.estimatedDelivery}
                    </span>
                    <span>PIN: {order.pincode}</span>
                  </div>

                  <div className="mt-4 grid grid-cols-5 gap-1.5">
                    {TRACKING_STEPS.map((step, idx) => {
                      const done = idx <= currentStepIdx;
                      return (
                        <div key={step} className="text-center">
                          <div
                            className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                              done
                                ? "bg-[#1e4631] text-white"
                                : "bg-[#dfd7c8] text-[#56625a]"
                            }`}
                          >
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              idx + 1
                            )}
                          </div>
                          <p
                            className={`mt-1.5 text-[10px] leading-tight sm:text-[11px] ${
                              done
                                ? "font-bold text-[#1e4631]"
                                : "text-[#8a948d]"
                            }`}
                          >
                            {step}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.productId}-${item.packLabel}`}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <Link
                          to={`/shop/${item.slug}`}
                          className="text-xs font-bold text-[#1c231f] hover:text-[#1e4631]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[11px] text-[#56625a]">
                          {item.packLabel} × {item.quantity}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#1c231f]">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f2ece1] pt-3 text-xs text-[#56625a]">
                  <span>Deliver to: {order.address}</span>
                  <div className="flex items-center gap-3">
                    <span>
                      Subtotal ₹{order.subtotal}
                      {order.discount > 0 ? ` • Saved ₹${order.discount}` : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleReorder(order)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#1e4631] px-3 py-1 text-[11px] font-bold text-[#1e4631] transition hover:bg-[#1e4631] hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reorder
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Sidebar: Firebase Auth + Saved Addresses */}
        <div className="space-y-6 lg:col-span-4">
          {!user && (
            <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LogIn className="h-5 w-5 text-[#1e4631]" />
                  <h3 className="font-display text-2xl font-bold text-[#1c231f]">
                    {authMode === "login" ? "Student Sign In" : "Create Account"}
                  </h3>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    firebaseReady
                      ? "bg-[#1e4631]/10 text-[#1e4631]"
                      : "bg-[#f2ece1] text-[#b86b35]"
                  }`}
                >
                  {firebaseReady ? "Firebase Live" : "Setup .env"}
                </span>
              </div>

              <form onSubmit={handleAuthSubmit} className="mt-4 space-y-3">
                {authMode === "signup" && (
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-xs focus:border-[#1e4631] focus:outline-none"
                  />
                )}
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-xs focus:border-[#1e4631] focus:outline-none"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-xs focus:border-[#1e4631] focus:outline-none"
                />

                {authError && (
                  <p className="text-[11px] font-semibold text-red-600">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#1e4631] py-2.5 text-xs font-bold text-white hover:bg-[#153323]"
                >
                  {authMode === "login" ? "Sign In with Email" : "Create Account"}
                </button>
              </form>

              <button
                type="button"
                onClick={() =>
                  loginWithGoogle().catch((err) =>
                    setAuthError(
                      err instanceof Error ? err.message : "Google sign-in unavailable."
                    )
                  )
                }
                className="mt-2.5 w-full rounded-full border border-[#d7ccb8] bg-[#faf7f2] py-2.5 text-xs font-bold text-[#1c231f] hover:border-[#1e4631]"
              >
                Continue with Google
              </button>

              <p className="mt-3 text-center text-[11px] text-[#56625a]">
                {authMode === "login" ? "New hosteler?" : "Already registered?"}{" "}
                <button
                  type="button"
                  onClick={() =>
                    setAuthMode(authMode === "login" ? "signup" : "login")
                  }
                  className="font-bold text-[#1e4631] hover:underline"
                >
                  {authMode === "login" ? "Create account" : "Sign in"}
                </button>
              </p>
            </div>
          )}

          <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#1e4631]" />
              <h3 className="font-display text-2xl font-bold text-[#1c231f]">
                Saved Hostel &amp; Home Addresses
              </h3>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-2xl border border-[#1e4631]/30 bg-[#faf7f2] p-4">
                <span className="rounded-full bg-[#1e4631] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  Default Hostel
                </span>
                <p className="mt-2 font-bold text-[#1c231f]">
                  Room 314, Homi Bhabha Boys Hostel
                </p>
                <p className="mt-0.5 text-[#56625a]">
                  Shivajinagar, Pune, Maharashtra — 411004
                </p>
              </div>
              <div className="rounded-2xl border border-[#e6dfd2] p-4">
                <span className="rounded-full bg-[#f2ece1] px-2.5 py-0.5 text-[10px] font-bold text-[#b86b35]">
                  Home
                </span>
                <p className="mt-2 font-bold text-[#1c231f]">
                  42 Indiranagar 2nd Stage
                </p>
                <p className="mt-0.5 text-[#56625a]">
                  Bengaluru, Karnataka — 560038
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#e6dfd2] bg-[#1e4631] p-6 text-white">
            <Package className="h-7 w-7 text-[#d49b35]" />
            <h3 className="font-display mt-3 text-2xl font-bold">
              Doctor &amp; Store Admin
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#d7e0da]">
              Manage Firestore products with local images, seed catalog, and update
              live delivery tracking statuses.
            </p>
            <Link
              to="/admin"
              className="mt-4 inline-flex rounded-full bg-[#d49b35] px-5 py-2.5 text-xs font-bold text-[#153323]"
            >
              Open Store Admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
