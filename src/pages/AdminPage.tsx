import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Database,
  Download,
  FileJson,
  FileSpreadsheet,
  Image as ImageIcon,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  LOCAL_GALLERY_IMAGES,
  fetchEnquiriesFromStore,
  seedInitialCatalogToFirestore,
} from "@/services/firebaseStore";
import {
  FullBackupPayload,
  downloadExcelWorkbookBackup,
  downloadJsonBackup,
  downloadOrdersCsv,
  downloadProductsCsv,
  openPrintablePdfBackup,
} from "@/utils/backupExport";
import { OrderStatus, Product, ProductCategory, PromoPopupConfig } from "@/types";

const STATUS_OPTIONS: OrderStatus[] = [
  "Confirmed",
  "Quality Checked",
  "Dispatched",
  "Out for Delivery",
  "Delivered",
];

export function AdminPage() {
  const {
    firebaseReady,
    products,
    articles,
    orders,
    updateOrderStatus,
    addCustomProduct,
    promoConfig,
    savePromoConfig,
    setIsOfferPopupOpen,
    showToast,
  } = useStore();

  const [seedResult, setSeedResult] = useState("");
  const [exporting, setExporting] = useState(false);

  // Offer Popup & Coupon Editor State
  const [popupDraft, setPopupDraft] = useState<PromoPopupConfig>(promoConfig);
  useEffect(() => {
    setPopupDraft(promoConfig);
  }, [promoConfig]);

  // Product Creator State
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] =
    useState<Exclude<ProductCategory, "All">>("Makhana & Puffs");
  const [price, setPrice] = useState("249");
  const [mrp, setMrp] = useState("299");
  const [weight, setWeight] = useState("150g");
  const [selectedLocalImage, setSelectedLocalImage] = useState(
    LOCAL_GALLERY_IMAGES[0].path
  );
  const [localUploadPreview, setLocalUploadPreview] = useState<string | null>(
    null
  );

  const handleSeed = async () => {
    try {
      const res = await seedInitialCatalogToFirestore();
      setSeedResult(
        `Seeded ${res.productsSeeded} products & ${res.articlesSeeded} articles into Firestore!`
      );
      showToast("Firestore seeded successfully!");
    } catch (err) {
      setSeedResult(
        err instanceof Error ? err.message : "Could not seed Firestore."
      );
    }
  };

  const handleSavePopup = async (e: React.FormEvent) => {
    e.preventDefault();
    await savePromoConfig(popupDraft);
  };

  const buildBackupPayload = async (): Promise<FullBackupPayload> => {
    const enquiries = await fetchEnquiriesFromStore();
    return {
      exportedAt: new Date().toISOString(),
      brand: "Hosteler's Bite",
      summary: {
        totalProducts: products.length,
        totalOrders: orders.length,
        totalArticles: articles.length,
        totalEnquiries: enquiries.length,
        totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
      },
      promoPopup: promoConfig,
      products,
      orders,
      articles,
      enquiries,
    };
  };

  const handleExport = async (
    format: "json" | "excel" | "orders-csv" | "products-csv" | "pdf"
  ) => {
    setExporting(true);
    try {
      const payload = await buildBackupPayload();
      if (format === "json") {
        downloadJsonBackup(payload);
        showToast("Downloaded full JSON backup");
      } else if (format === "excel") {
        downloadExcelWorkbookBackup(payload);
        showToast("Downloaded All-in-One Excel (.xls) backup");
      } else if (format === "orders-csv") {
        downloadOrdersCsv(payload.orders);
        showToast("Downloaded Orders Excel CSV");
      } else if (format === "products-csv") {
        downloadProductsCsv(payload.products);
        showToast("Downloaded Products Excel CSV");
      } else if (format === "pdf") {
        openPrintablePdfBackup(payload);
        showToast("Opened printable PDF backup report");
      }
    } finally {
      setExporting(false);
    }
  };

  const handleLocalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLocalUploadPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const numPrice = Number(price) || 199;
    const numMrp = Number(mrp) || numPrice + 40;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newProduct: Product = {
      id: `hb-custom-${Date.now()}`,
      slug: `${slug}-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      subtitle:
        subtitle.trim() ||
        "Small-batch doctor-crafted healthy snack with zero palm oil",
      category,
      badge: "New Launch",
      doshaNote: "Clean Nutrition • 0g Refined Sugar",
      goals: ["Late-Night Craving", "Exam Focus"],
      image: localUploadPreview || selectedLocalImage,
      price: numPrice,
      mrp: numMrp,
      rating: 5.0,
      reviewCount: 1,
      shortDescription:
        subtitle.trim() ||
        "Crafted by our doctor team for clean everyday nutrition with zero palm oil and zero refined sugar.",
      doctorNote:
        "Prepared in our clean food kitchen using whole ingredients that are tasty, filling, and easy to digest.",
      ingredients: [
        { name: "Whole Roasted Grains & Seeds", role: "Clean sustained energy" },
        { name: "Natural Spices & Dry Fruits", role: "Supports great taste & everyday nutrition" },
      ],
      benefits: [
        "Zero palm oil & zero refined sugar",
        "Hostel-friendly resealable freshness",
      ],
      servingSuggestions: ["Enjoy 30g during study or evening tea breaks."],
      nutritionServingSize: "30g",
      nutrition: [
        { nutrient: "Energy", perServing: "120 kcal", per100g: "400 kcal" },
        { nutrient: "Protein", perServing: "4.0 g", per100g: "13.3 g" },
        { nutrient: "Added Sugar", perServing: "0 g", per100g: "0 g" },
      ],
      packs: [{ label: `Standard Pack (${weight})`, weight, price: numPrice, mrp: numMrp }],
      isFeatured: true,
    };

    await addCustomProduct(newProduct);
    setName("");
    setSubtitle("");
    setLocalUploadPreview(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e6dfd2] pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
            BAMS Doctor &amp; Store Console
          </p>
          <h1 className="font-display mt-1 text-4xl font-bold text-[#1c231f]">
            Firebase, Offers &amp; Backup Manager
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
              firebaseReady
                ? "bg-[#1e4631] text-white"
                : "border border-[#b86b35] bg-[#f2ece1] text-[#b86b35]"
            }`}
          >
            <Database className="h-4 w-4" />
            {firebaseReady
              ? "Firebase Connected"
              : "Local Mode (.env Firebase keys pending)"}
          </span>

          <button
            type="button"
            onClick={handleSeed}
            className="rounded-full bg-[#d49b35] px-5 py-2 text-xs font-bold text-[#153323] hover:brightness-105"
          >
            Seed Firestore Catalog
          </button>
        </div>
      </div>

      {seedResult && (
        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#1e4631]/30 bg-[#f2ece1] px-4 py-3 text-xs font-semibold text-[#1e4631]">
          <CheckCircle2 className="h-4 w-4" />
          <span>{seedResult}</span>
        </div>
      )}

      {/* TOP ROW: Offer Popup Control + Full Data Backup */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* 1. Offer Popup & Coupon Manager */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#b86b35]" />
                <h2 className="font-display text-2xl font-bold text-[#1c231f]">
                  Offer Popup &amp; Coupon Code
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOfferPopupOpen(true)}
                className="rounded-full border border-[#1e4631] px-3.5 py-1.5 text-xs font-bold text-[#1e4631] hover:bg-[#f2ece1]"
              >
                Preview Popup
              </button>
            </div>
            <p className="mt-1 text-xs text-[#56625a]">
              Set the popup offer (e.g., 25% OFF) and coupon code shown to visitors.
              Saved to Firestore &amp; applied automatically in Cart/Checkout.
            </p>

            <form onSubmit={handleSavePopup} className="mt-5 space-y-3.5">
              <label className="flex items-center justify-between rounded-2xl border border-[#e6dfd2] bg-[#faf7f2] px-4 py-3 text-xs font-bold text-[#1c231f]">
                <span>Show Welcome Offer Popup to Visitors</span>
                <input
                  type="checkbox"
                  checked={popupDraft.enabled}
                  onChange={(e) =>
                    setPopupDraft((prev) => ({
                      ...prev,
                      enabled: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#1e4631]"
                />
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold text-[#56625a]">
                    Coupon Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={popupDraft.couponCode}
                    onChange={(e) =>
                      setPopupDraft((prev) => ({
                        ...prev,
                        couponCode: e.target.value.toUpperCase(),
                      }))
                    }
                    placeholder="HOSTEL25"
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm font-bold uppercase text-[#1e4631] focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#56625a]">
                    Discount % *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    required
                    value={popupDraft.discountPercent}
                    onChange={(e) =>
                      setPopupDraft((prev) => ({
                        ...prev,
                        discountPercent: Number(e.target.value),
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm font-bold focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-xs font-bold text-[#56625a]">
                    Min Order (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={popupDraft.minOrder}
                    onChange={(e) =>
                      setPopupDraft((prev) => ({
                        ...prev,
                        minOrder: Number(e.target.value),
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Badge Label
                </label>
                <input
                  type="text"
                  value={popupDraft.badgeText}
                  onChange={(e) =>
                    setPopupDraft((prev) => ({
                      ...prev,
                      badgeText: e.target.value,
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Popup Headline
                </label>
                <input
                  type="text"
                  value={popupDraft.title}
                  onChange={(e) =>
                    setPopupDraft((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Popup Subtitle
                </label>
                <textarea
                  rows={2}
                  value={popupDraft.subtitle}
                  onChange={(e) =>
                    setPopupDraft((prev) => ({
                      ...prev,
                      subtitle: e.target.value,
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-xs focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#1e4631] py-3 text-xs font-bold text-white hover:bg-[#153323]"
              >
                Save &amp; Publish Offer Popup
              </button>
            </form>
          </div>
        </div>

        {/* 2. Full Data Backup & Export */}
        <div className="lg:col-span-6">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <div>
              <div className="flex items-center gap-2">
                <Download className="h-5 w-5 text-[#1e4631]" />
                <h2 className="font-display text-2xl font-bold text-[#1c231f]">
                  Backup All Store Data
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#56625a]">
                Download a complete snapshot of Orders, Products, Enquiries, Blogs,
                and Offer Settings in Excel, JSON, or printable PDF format.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-[#faf7f2] p-3">
                  <p className="text-xs text-[#56625a]">Products</p>
                  <p className="text-xl font-extrabold text-[#1e4631]">
                    {products.length}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#faf7f2] p-3">
                  <p className="text-xs text-[#56625a]">Orders</p>
                  <p className="text-xl font-extrabold text-[#1e4631]">
                    {orders.length}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#faf7f2] p-3">
                  <p className="text-xs text-[#56625a]">Articles</p>
                  <p className="text-xl font-extrabold text-[#1e4631]">
                    {articles.length}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("excel")}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#1e4631] bg-[#1e4631] px-4 py-3.5 text-left text-xs font-bold text-white transition hover:bg-[#153323] disabled:opacity-60"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileSpreadsheet className="h-4 w-4 text-[#d49b35]" />
                    Download All Data in Excel (.xls)
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px]">
                    Recommended
                  </span>
                </button>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => handleExport("orders-csv")}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-3 text-xs font-bold text-[#1c231f] hover:border-[#1e4631]"
                  >
                    <FileSpreadsheet className="h-4 w-4 text-[#1e4631]" />
                    Orders CSV (Excel)
                  </button>
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => handleExport("products-csv")}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-3 text-xs font-bold text-[#1c231f] hover:border-[#1e4631]"
                  >
                    <FileSpreadsheet className="h-4 w-4 text-[#1e4631]" />
                    Products CSV (Excel)
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => handleExport("json")}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#d7ccb8] bg-white px-4 py-3 text-xs font-bold text-[#1c231f] hover:border-[#1e4631]"
                  >
                    <FileJson className="h-4 w-4 text-[#b86b35]" />
                    Full JSON Backup (.json)
                  </button>
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => handleExport("pdf")}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#d7ccb8] bg-white px-4 py-3 text-xs font-bold text-[#1c231f] hover:border-[#1e4631]"
                  >
                    <Printer className="h-4 w-4 text-[#b86b35]" />
                    Save / Print PDF Report
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 rounded-2xl bg-[#f2ece1] px-4 py-3 text-[11px] text-[#56625a]">
              Tip: When Firebase is connected, exports include live Firestore orders
              and customer enquiries submitted on the Contact page.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW: Add Product + Live Order Status */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-[#1e4631]" />
              <h2 className="font-display text-2xl font-bold text-[#1c231f]">
                Add Product (Local Images)
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#56625a]">
              Pick an existing image from <code>public/images/</code> or upload a
              local image file directly.
            </p>

            <form onSubmit={handleCreateProduct} className="mt-5 space-y-3.5">
              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Masala Methi Khakhra Chips"
                  className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Short Subtitle
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Roasted whole wheat & kasuri methi crunch"
                  className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#56625a]">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as Exclude<ProductCategory, "All">)
                    }
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3 py-2 text-xs font-semibold focus:border-[#1e4631] focus:outline-none"
                  >
                    <option>Makhana &amp; Puffs</option>
                    <option>Energy Laddoos</option>
                    <option>Millet &amp; Seed Mixes</option>
                    <option>Herbal Infusions</option>
                    <option>Healthy Combo Packs</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#56625a]">
                    Pack Weight
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#56625a]">
                    Selling Price (₹)
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#56625a]">
                    MRP (₹)
                  </label>
                  <input
                    type="number"
                    value={mrp}
                    onChange={(e) => setMrp(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3.5 py-2 text-sm focus:border-[#1e4631] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#56625a]">
                  Choose Local Asset Image
                </label>
                <select
                  value={selectedLocalImage}
                  onChange={(e) => {
                    setSelectedLocalImage(e.target.value);
                    setLocalUploadPreview(null);
                  }}
                  className="mt-1 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-3 py-2 text-xs font-semibold focus:border-[#1e4631] focus:outline-none"
                >
                  {LOCAL_GALLERY_IMAGES.map((img) => (
                    <option key={img.path} value={img.path}>
                      {img.label} ({img.path})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-[#1e4631]/40 bg-[#faf7f2] px-4 py-3 text-xs font-semibold text-[#1e4631] hover:bg-[#f2ece1]">
                  <Upload className="h-4 w-4" />
                  <span>Or Select Image File From PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLocalFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <img
                src={localUploadPreview || selectedLocalImage}
                alt="Preview"
                className="aspect-[16/9] w-full rounded-2xl border border-[#e6dfd2] object-cover"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1e4631] py-3 text-xs font-bold text-white hover:bg-[#153323]"
              >
                <Plus className="h-4 w-4" />
                Save Product to Storefront
              </button>
            </form>
          </div>
        </div>

        {/* Live Order Status Updater */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#1e4631]" />
              <h2 className="font-display text-2xl font-bold text-[#1c231f]">
                Manage Orders &amp; Tracking Status
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#56625a]">
              Updating an order status reflects immediately in My Account and Firestore.
            </p>

            <div className="mt-5 space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e6dfd2] bg-[#faf7f2] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1c231f]">
                      #{order.id} — {order.customerName}
                    </p>
                    <p className="text-xs text-[#56625a]">
                      ₹{order.total} ({order.paymentStatus}
                      {order.utrNumber ? ` • UTR: ${order.utrNumber}` : ""}) • PIN{" "}
                      {order.pincode}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#56625a]">
                      {order.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                    </p>
                  </div>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="rounded-full border border-[#1e4631] bg-white px-4 py-2 text-xs font-bold text-[#1e4631] focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
