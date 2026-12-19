import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { ProductCategory, WellnessGoal } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

const GOALS: ("All Goals" | WellnessGoal)[] = [
  "All Goals",
  "Exam Focus",
  "Late-Night Craving",
  "Gut & Digestion",
  "Immunity & Strength",
];

export function ShopPage() {
  const { products, promoConfig } = useStore();
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("category") as ProductCategory | null;
  const initialGoal = searchParams.get("goal") as WellnessGoal | null;

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(
    initialCat && CATEGORIES.includes(initialCat) ? initialCat : "All"
  );
  const [selectedGoal, setSelectedGoal] = useState<"All Goals" | WellnessGoal>(
    initialGoal && GOALS.includes(initialGoal) ? initialGoal : "All Goals"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch =
        selectedCategory === "All" || p.category === selectedCategory;
      const goalMatch =
        selectedGoal === "All Goals" || p.goals.includes(selectedGoal);
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.name.toLowerCase().includes(q));
      return catMatch && goalMatch && queryMatch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, selectedGoal, searchQuery, sortBy]);

  return (
    <div className="pb-16">
      <section className="border-b border-[#e6dfd2] bg-[#f2ece1] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#b86b35]">
                <Sparkles className="h-3.5 w-3.5" />
                Doctor-Formulated Pantry
              </p>
              <h1 className="font-display mt-2 text-4xl font-bold text-[#1c231f] sm:text-5xl">
                Shop Clean Snacks &amp; Combos
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#56625a] sm:text-base">
                Every snack is slow-roasted in small batches with zero refined sugar
                and zero palm oil. Use code <strong>{promoConfig.couponCode}</strong>{" "}
                ({promoConfig.discountPercent}% off) at checkout.
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#56625a]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search makhana, ragi, kadha..."
                className="w-full rounded-full border border-[#d7ccb8] bg-white py-3 pl-11 pr-4 text-sm text-[#1c231f] placeholder:text-[#8a948d] focus:border-[#1e4631] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#1e4631] text-white shadow-xs"
                      : "border border-[#d7ccb8] bg-white text-[#1c231f] hover:border-[#1e4631]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e6dfd2] pb-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#56625a]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Health Goal:
            </span>
            {GOALS.map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => setSelectedGoal(goal)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  selectedGoal === goal
                    ? "bg-[#b86b35] text-white"
                    : "bg-[#f2ece1] text-[#1c231f] hover:bg-[#e5dccb]"
                }`}
              >
                {goal}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <span className="text-xs text-[#56625a]">
              {filteredProducts.length} products
            </span>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
              }
              className="rounded-full border border-[#d7ccb8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1c231f] focus:border-[#1e4631] focus:outline-none"
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="my-16 rounded-3xl border border-[#e6dfd2] bg-white p-10 text-center">
            <p className="font-display text-2xl font-bold text-[#1c231f]">
              No snacks matched your filters
            </p>
            <p className="mt-1 text-sm text-[#56625a]">
              Try resetting your health goal or search keyword.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedGoal("All Goals");
                setSearchQuery("");
              }}
              className="mt-4 rounded-full bg-[#1e4631] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
