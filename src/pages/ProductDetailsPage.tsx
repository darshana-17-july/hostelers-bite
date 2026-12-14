import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle2,
  ChevronRight,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Stethoscope,
  Utensils,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, addToCart } = useStore();
  const product = products.find((p) => p.slug === slug);

  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-bold text-[#1c231f]">
          Product Not Found
        </h1>
        <Link
          to="/shop"
          className="mt-5 inline-flex rounded-full bg-[#1e4631] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);
  const selectedPack = product.packs[selectedPackIndex] ?? product.packs[0];
  const discountPct = Math.round(
    ((selectedPack.mrp - selectedPack.price) / selectedPack.mrp) * 100
  );

  return (
    <div className="pb-16">
      <div className="border-b border-[#e6dfd2] bg-[#f5efe4]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs text-[#56625a] sm:px-6 lg:px-8">
          <Link to="/" className="hover:text-[#1e4631]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/shop" className="hover:text-[#1e4631]">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-semibold text-[#1c231f]">
            {product.name}
          </span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="sticky top-24 overflow-hidden rounded-[2rem] border border-[#e6dfd2] bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-[#f2ece1]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {product.badge && (
                  <span className="absolute left-5 top-5 rounded-full bg-[#1e4631] px-4 py-1.5 text-xs font-bold text-white">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#e6dfd2] border-t border-[#e6dfd2] bg-[#faf7f2] text-center">
                <div className="p-3.5">
                  <p className="text-[11px] font-bold uppercase text-[#b86b35]">
                    Refined Sugar
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#1c231f]">0g Added</p>
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-bold uppercase text-[#b86b35]">
                    Oil Used
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#1c231f]">
                    Zero Palm Oil
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-bold uppercase text-[#b86b35]">
                    Formulation
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#1c231f]">
                    BAMS Certified
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#f2ece1] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1c231f]">
                <Star className="h-4 w-4 fill-[#d49b35] text-[#d49b35]" />
                {product.rating} ({product.reviewCount} verified reviews)
              </span>
            </div>

            <h1 className="font-display mt-3 text-3xl font-bold text-[#1c231f] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-base font-medium text-[#56625a]">
              {product.subtitle}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d7ccb8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1e4631]">
              <Stethoscope className="h-4 w-4 text-[#b86b35]" />
              {product.doshaNote}
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-[#1c231f]">
                ₹{selectedPack.price}
              </span>
              <span className="text-base text-[#8a948d] line-through">
                ₹{selectedPack.mrp}
              </span>
              {discountPct > 0 && (
                <span className="rounded-full bg-[#b86b35]/15 px-2.5 py-1 text-xs font-bold text-[#b86b35]">
                  Save {discountPct}%
                </span>
              )}
              <span className="text-xs text-[#56625a]">(Incl. of all taxes)</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#56625a]">
              {product.shortDescription}
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1c231f]">
                Select Pack Size
              </p>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                {product.packs.map((pack, idx) => {
                  const active = idx === selectedPackIndex;
                  return (
                    <button
                      key={pack.label}
                      type="button"
                      onClick={() => setSelectedPackIndex(idx)}
                      className={`rounded-2xl border p-3 text-left transition ${
                        active
                          ? "border-[#1e4631] bg-[#1e4631]/5 ring-1 ring-[#1e4631]"
                          : "border-[#dfd7c8] bg-white hover:border-[#1e4631]"
                      }`}
                    >
                      <p className="text-xs font-bold text-[#1c231f]">
                        {pack.label}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-[#1e4631]">
                        ₹{pack.price}{" "}
                        <span className="text-[11px] font-normal text-[#8a948d] line-through">
                          ₹{pack.mrp}
                        </span>
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <div className="inline-flex items-center rounded-full border border-[#d7ccb8] bg-white px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-[#1c231f] hover:text-[#1e4631]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-8 text-center text-sm font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2 text-[#1c231f] hover:text-[#1e4631]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(
                    product,
                    selectedPack.label,
                    selectedPack.price,
                    selectedPack.mrp,
                    quantity
                  )
                }
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1e4631] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#153323]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart — ₹{selectedPack.price * quantity}
              </button>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-[#56625a]">
              <ShieldCheck className="h-4 w-4 text-[#1e4631]" />
              Cash on Delivery (COD) &amp; UPI accepted • Free shipping on orders ₹499+
            </p>

            <div className="mt-7 rounded-3xl border border-[#d7ccb8] bg-[#f2ece1] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1e4631]">
                <Stethoscope className="h-4 w-4 text-[#b86b35]" />
                Doctor &amp; Nutritionist Note
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#1c231f]">
                {product.doctorNote}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-[#1e4631]" />
                <h2 className="font-display text-2xl font-bold text-[#1c231f] sm:text-3xl">
                  Clean, Honest Ingredients
                </h2>
              </div>
              <div className="mt-5 divide-y divide-[#f2ece1]">
                {product.ingredients.map((ing) => (
                  <div key={ing.name} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-bold text-[#1e4631]">{ing.name}</p>
                    <p className="mt-0.5 text-xs text-[#56625a]">{ing.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#b86b35]" />
                  <h3 className="font-display text-2xl font-bold text-[#1c231f]">
                    Key Health Benefits
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {product.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#56625a] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e4631]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6">
                <div className="flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-[#1e4631]" />
                  <h3 className="font-display text-2xl font-bold text-[#1c231f]">
                    Serving Suggestions
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {product.servingSuggestions.map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#56625a] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b86b35]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#1c231f] sm:text-3xl">
                Nutritional Information
              </h2>
              <p className="mt-1 text-xs font-medium text-[#56625a]">
                Serving Size: {product.nutritionServingSize}
              </p>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#e6dfd2]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#1e4631] text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Nutrient</th>
                      <th className="px-4 py-3 font-semibold">Per Serving</th>
                      <th className="px-4 py-3 font-semibold">Per 100g</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#efe8dc] bg-white">
                    {product.nutrition.map((row) => (
                      <tr key={row.nutrient} className="hover:bg-[#faf7f2]">
                        <td className="px-4 py-2.5 font-medium text-[#1c231f]">
                          {row.nutrient}
                        </td>
                        <td className="px-4 py-2.5 font-bold text-[#1e4631]">
                          {row.perServing}
                        </td>
                        <td className="px-4 py-2.5 text-[#56625a]">
                          {row.per100g}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-[#56625a]">
                *Values are lab-verified averages from our Pune small-batch kitchen.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-3xl font-bold text-[#1c231f]">
            Pair It With These Hostel Favorites
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
