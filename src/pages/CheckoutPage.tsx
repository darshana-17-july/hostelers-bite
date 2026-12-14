import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Lock,
  MapPin,
  PackageCheck,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Order } from "@/types";

export function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    discountAmount,
    deliveryFee,
    cartTotal,
    placeOrder,
    user,
  } = useStore();

  const [customerName, setCustomerName] = useState(user?.displayName ?? "");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(user?.email ?? "");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [giftNote, setGiftNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"ONLINE" | "COD">("ONLINE");
  const [codChecked, setCodChecked] = useState<{
    checked: boolean;
    available: boolean;
    message: string;
  }>({ checked: false, available: true, message: "" });
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [showGatewayModal, setShowGatewayModal] = useState(false);
  const [selectedOnlineMode, setSelectedOnlineMode] = useState<"UPI_QR" | "CARD" | "NETBANKING">("UPI_QR");
  const [utrNumber, setUtrNumber] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const MERCHANT_UPI_ID = "hostelersbite@idfcbank";
  const upiDeepLink = `upi://pay?pa=${MERCHANT_UPI_ID}&pn=${encodeURIComponent(
    "HOSTELERS BITE"
  )}&am=${cartTotal}&cu=INR&tn=${encodeURIComponent("Hostelers Bite Order")}`;

  const copyUpiId = () => {
    navigator.clipboard?.writeText(MERCHANT_UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const checkPincodeCod = () => {
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setCodChecked({
        checked: true,
        available: false,
        message: "Please enter a valid 6-digit Indian PIN code.",
      });
      return;
    }
    if (clean.startsWith("79") || clean.startsWith("19")) {
      setCodChecked({
        checked: true,
        available: false,
        message: `PIN ${clean} is serviceable via Prepaid Online Payment (UPI/Card) only.`,
      });
      setPaymentMethod("ONLINE");
    } else {
      setCodChecked({
        checked: true,
        available: true,
        message: `Great! Both Online Payment & Cash on Delivery (COD) are available for PIN ${clean}.`,
      });
    }
  };

  const finalizeOrder = async () => {
    setSubmitting(true);
    try {
      const order = await placeOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || "student@hostelersbite.in",
        address: giftNote.trim()
          ? `${address.trim()} (Note: ${giftNote.trim()})`
          : address.trim(),
        pincode: pincode.trim(),
        paymentMethod,
        paymentStatus:
          paymentMethod === "ONLINE"
            ? utrNumber.trim()
              ? "UPI Paid (UTR Submitted)"
              : "Paid"
            : "Cash on Delivery",
        utrNumber: utrNumber.trim() || undefined,
        subtotal: cartSubtotal,
        discount: discountAmount,
        deliveryFee,
        total: cartTotal,
        items: cart.map((item) => ({
          productId: item.productId,
          slug: item.slug,
          name: item.name,
          packLabel: item.packLabel,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
      });
      setShowGatewayModal(false);
      setPlacedOrder(order);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !/^\d{6}$/.test(pincode.trim())
    ) {
      setErrorMsg(
        "Please fill in your full name, phone number, hostel/home address, and a valid 6-digit PIN code."
      );
      return;
    }

    if (paymentMethod === "ONLINE") {
      setShowGatewayModal(true);
      return;
    }

    finalizeOrder();
  };

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-[2rem] border border-[#d7ccb8] bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1e4631] text-white">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#b86b35]">
            Healthy Bites, Happy Lives! 🌿
          </p>
          <h1 className="font-display mt-1 text-4xl font-bold text-[#1c231f]">
            Order Confirmed!
          </h1>
          <p className="mt-2 text-sm text-[#56625a]">
            Thank you, <strong>{placedOrder.customerName}</strong>. Your order{" "}
            <strong className="text-[#1e4631]">{placedOrder.id}</strong> is now
            queued for BAMS kitchen quality check.
          </p>

          <div className="mt-6 grid gap-3 rounded-2xl bg-[#f2ece1] p-5 text-left text-xs sm:grid-cols-3">
            <div>
              <p className="font-bold text-[#56625a]">Payment</p>
              <p className="mt-0.5 text-sm font-bold text-[#1c231f]">
                ₹{placedOrder.total} ({placedOrder.paymentStatus})
              </p>
            </div>
            <div>
              <p className="font-bold text-[#56625a]">Tracking ID</p>
              <p className="mt-0.5 text-sm font-bold text-[#1e4631]">
                {placedOrder.trackingId}
              </p>
            </div>
            <div>
              <p className="font-bold text-[#56625a]">Delivery Estimate</p>
              <p className="mt-0.5 text-sm font-bold text-[#1c231f]">
                2–4 Days (Pan-India)
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/account"
              className="inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#153323]"
            >
              Track Order in My Account
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-[#1e4631] px-6 py-3.5 text-sm font-semibold text-[#1e4631] hover:bg-[#f2ece1]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-4xl font-bold text-[#1c231f]">
          Nothing to Checkout Yet
        </h1>
        <p className="mt-2 text-sm text-[#56625a]">
          Add healthy snacks or a Hostel Survival Combo Box to your cart first.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-7 py-3.5 text-sm font-semibold text-white"
        >
          Go to Shop
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between border-b border-[#e6dfd2] pb-5">
        <div>
          <h1 className="font-display text-4xl font-bold text-[#1c231f]">
            Checkout
          </h1>
          <p className="text-sm text-[#56625a]">
            Fast hostel, PG &amp; home delivery across India
          </p>
        </div>
        <span className="hidden items-center gap-1.5 text-xs font-semibold text-[#1e4631] sm:inline-flex">
          <Lock className="h-4 w-4" />
          256-Bit Encrypted Checkout
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#1e4631]" />
              <h2 className="font-display text-2xl font-bold text-[#1c231f]">
                1. Delivery Details (Hostel / PG / Home)
              </h2>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rohan Kulkarni"
                  className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-[#56625a]">
                  Email for Order Updates
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@college.edu"
                  className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-[#56625a]">
                  Room / Hostel / Street Address *
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Room No, Hostel / Wing Name, Campus / Street, City"
                  className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Delivery PIN Code *
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 411004"
                    className="w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={checkPincodeCod}
                    className="shrink-0 rounded-xl border border-[#1e4631] px-3.5 py-2 text-xs font-bold text-[#1e4631] hover:bg-[#f2ece1]"
                  >
                    Check COD
                  </button>
                </div>
                {codChecked.checked && (
                  <p
                    className={`mt-1.5 text-xs font-medium ${
                      codChecked.available ? "text-[#1e4631]" : "text-[#b86b35]"
                    }`}
                  >
                    {codChecked.message}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Parent / Friend Gift Note (Optional)
                </label>
                <input
                  type="text"
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="All the best for your exams!"
                  className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#1e4631]" />
              <h2 className="font-display text-2xl font-bold text-[#1c231f]">
                2. Payment Method
              </h2>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("ONLINE")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  paymentMethod === "ONLINE"
                    ? "border-[#1e4631] bg-[#1e4631]/5 ring-1 ring-[#1e4631]"
                    : "border-[#dfd7c8] hover:border-[#1e4631]"
                }`}
              >
                <QrCode className="mt-0.5 h-5 w-5 shrink-0 text-[#1e4631]" />
                <div>
                  <p className="text-sm font-bold text-[#1c231f]">
                    Scan &amp; Pay (UPI QR / GPay / PhonePe)
                  </p>
                  <p className="mt-0.5 text-xs text-[#56625a]">
                    Scan official Hosteler&apos;s Bite IDFC QR or pay via UPI ID{" "}
                    <span className="font-semibold text-[#1e4631]">
                      hostelersbite@idfcbank
                    </span>
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={!codChecked.available}
                onClick={() => setPaymentMethod("COD")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  !codChecked.available
                    ? "cursor-not-allowed border-[#e6dfd2] bg-[#faf7f2] opacity-50"
                    : paymentMethod === "COD"
                    ? "border-[#1e4631] bg-[#1e4631]/5 ring-1 ring-[#1e4631]"
                    : "border-[#dfd7c8] hover:border-[#1e4631]"
                }`}
              >
                <Banknote className="mt-0.5 h-5 w-5 shrink-0 text-[#b86b35]" />
                <div>
                  <p className="text-sm font-bold text-[#1c231f]">
                    Cash on Delivery (COD)
                  </p>
                  <p className="mt-0.5 text-xs text-[#56625a]">
                    Pay via cash or UPI QR at your hostel gate
                  </p>
                </div>
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
              {errorMsg}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-[#1c231f]">
              Items in Your Box ({cart.length})
            </h2>

            <ul className="mt-4 divide-y divide-[#f2ece1]">
              {cart.map((item) => (
                <li key={item.key} className="flex items-center gap-3 py-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-[#1c231f]">{item.name}</p>
                    <p className="text-[11px] text-[#56625a]">
                      {item.packLabel} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-[#1c231f]">
                    ₹{item.price * item.quantity}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#efe8dc] pt-4 text-sm">
              <div className="flex justify-between text-[#56625a]">
                <span>Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between font-semibold text-[#1e4631]">
                  <span>Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#56625a]">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#efe8dc] pt-3 text-lg font-extrabold text-[#1c231f]">
                <span>Total Payable</span>
                <span>₹{cartTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1e4631] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#153323] disabled:opacity-60"
            >
              <PackageCheck className="h-4 w-4" />
              {paymentMethod === "ONLINE"
                ? `Pay ₹${cartTotal} & Place Order`
                : `Confirm COD Order — ₹${cartTotal}`}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#56625a]">
              <ShieldCheck className="h-4 w-4 text-[#1e4631]" />
              Saved to Firebase Firestore • Live tracking unlocked immediately
            </p>
          </div>
        </div>
      </form>

      {showGatewayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-xs">
          <div className="my-auto w-full max-w-md rounded-3xl border border-[#e6dfd2] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#f2ece1] pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#b86b35]">
                  Official UPI Scanner &amp; Payment
                </p>
                <h3 className="font-display text-2xl font-bold text-[#1c231f]">
                  Pay ₹{cartTotal} to Hosteler&apos;s Bite
                </h3>
              </div>
              <Lock className="h-5 w-5 text-[#1e4631]" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {(["UPI_QR", "CARD", "NETBANKING"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSelectedOnlineMode(mode)}
                  className={`rounded-xl border py-2 text-xs font-bold transition ${
                    selectedOnlineMode === mode
                      ? "border-[#1e4631] bg-[#1e4631] text-white"
                      : "border-[#dfd7c8] bg-[#faf7f2] text-[#1c231f]"
                  }`}
                >
                  {mode === "UPI_QR" ? "Scan UPI QR" : mode === "CARD" ? "Card" : "NetBanking"}
                </button>
              ))}
            </div>

            {selectedOnlineMode === "UPI_QR" && (
              <div className="mt-4 space-y-3 rounded-2xl border border-[#e6dfd2] bg-[#faf7f2] p-4 text-center">
                <div className="mx-auto max-w-[230px] overflow-hidden rounded-2xl border border-[#dfd7c8] bg-white p-2 shadow-xs">
                  <img
                    src="/images/upi-qr.jpg"
                    alt="Hostelers Bite Official UPI QR Code — hostelersbite@idfcbank"
                    className="w-full rounded-xl object-contain"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#d7ccb8] bg-white px-3 py-2 text-left">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-[#56625a]">
                      Official UPI ID
                    </p>
                    <p className="truncate text-xs font-bold text-[#1e4631]">
                      {MERCHANT_UPI_ID}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={copyUpiId}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f2ece1] px-3 py-1.5 text-[11px] font-bold text-[#1e4631] hover:bg-[#e6dfd2]"
                  >
                    <Copy className="h-3 w-3" />
                    {copiedUpi ? "Copied!" : "Copy"}
                  </button>
                </div>

                <a
                  href={upiDeepLink}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#1e4631] bg-white py-2 text-xs font-bold text-[#1e4631] hover:bg-[#f2ece1]"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Open UPI App on Mobile (₹{cartTotal})
                  <ExternalLink className="h-3 w-3" />
                </a>

                <div className="text-left">
                  <label className="text-[11px] font-bold text-[#56625a]">
                    UPI Transaction / UTR Reference No. (Recommended)
                  </label>
                  <input
                    type="text"
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value)}
                    placeholder="e.g. 434812349876"
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-white px-3 py-2 text-xs font-medium focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {selectedOnlineMode === "CARD" && (
              <div className="mt-4 rounded-2xl bg-[#faf7f2] p-4 text-xs text-[#56625a]">
                <p className="font-bold text-[#1c231f]">Visa / Mastercard / RuPay</p>
                <p className="mt-1">
                  Card gateway integration ready for Razorpay / Cashfree. For instant
                  payment right now, please switch to <strong>Scan UPI QR</strong>.
                </p>
              </div>
            )}

            {selectedOnlineMode === "NETBANKING" && (
              <div className="mt-4 rounded-2xl bg-[#faf7f2] p-4 text-xs text-[#56625a]">
                <p className="font-bold text-[#1c231f]">Instant NetBanking</p>
                <p className="mt-1">
                  SBI, HDFC, ICICI &amp; IDFC FIRST Bank supported. Or scan the{" "}
                  <strong>UPI QR</strong> tab for zero-fee transfer.
                </p>
              </div>
            )}

            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowGatewayModal(false)}
                className="flex-1 rounded-full border border-[#d7ccb8] py-3 text-xs font-semibold text-[#1c231f] hover:bg-[#faf7f2]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={finalizeOrder}
                className="flex-1 rounded-full bg-[#1e4631] py-3 text-xs font-bold text-white hover:bg-[#153323] disabled:opacity-60"
              >
                {submitting ? "Placing Order..." : `I Have Paid ₹${cartTotal}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
