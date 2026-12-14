import { useState } from "react";
import {
  CheckCircle2,
  Database,
  Image as ImageIcon,
  Plus,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  LOCAL_GALLERY_IMAGES,
  seedInitialCatalogToFirestore,
} from "@/services/firebaseStore";
import { OrderStatus, Product, ProductCategory } from "@/types";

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
    orders,
    updateOrderStatus,
    addCustomProduct,
    showToast,
  } = useStore();

  const [seedResult, setSeedResult] = useState("");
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
            Firebase &amp; Local Catalog Manager
          </h1>
        </div>

        <div className="flex items-center gap-3">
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

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Add Product with Local Image */}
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
              local image file directly (no Firebase Storage required).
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
