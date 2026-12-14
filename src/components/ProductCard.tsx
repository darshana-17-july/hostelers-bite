import { Link } from "react-router-dom";
import { ShoppingBag, Star, Stethoscope } from "lucide-react";
import { Product } from "@/types";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const defaultPack = product.packs[0];
  const discountPct = Math.round(
    ((defaultPack.mrp - defaultPack.price) / defaultPack.mrp) * 100
  );

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#e6dfd2] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/shop/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-[#f2ece1]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1e4631] px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-xs">
            {product.badge}
          </span>
        )}
        {discountPct > 0 && (
          <span className="absolute right-3.5 top-3.5 rounded-full bg-[#b86b35] px-2.5 py-1 text-[11px] font-bold text-white">
            {discountPct}% OFF
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-[#b86b35]">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#1c231f]">
            <Star className="h-3.5 w-3.5 fill-[#d49b35] text-[#d49b35]" />
            {product.rating}
            <span className="text-[#8a948d]">({product.reviewCount})</span>
          </span>
        </div>

        <Link to={`/shop/${product.slug}`} className="mt-2 block">
          <h3 className="font-display text-2xl font-bold leading-snug text-[#1c231f] transition-colors group-hover:text-[#1e4631]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#56625a]">
          {product.subtitle}
        </p>

        <div className="mt-3 inline-flex items-center gap-1.5 self-start rounded-full bg-[#f2ece1] px-2.5 py-1 text-[11px] font-medium text-[#1e4631]">
          <Stethoscope className="h-3 w-3 shrink-0 text-[#b86b35]" />
          <span>{product.doshaNote}</span>
        </div>

        <div className="mt-auto mt-4 flex items-center justify-between border-t border-[#f2ece1] pt-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-[#1c231f]">
                ₹{defaultPack.price}
              </span>
              <span className="text-xs text-[#8a948d] line-through">
                ₹{defaultPack.mrp}
              </span>
            </div>
            <p className="text-[11px] text-[#56625a]">{defaultPack.weight}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              addToCart(
                product,
                defaultPack.label,
                defaultPack.price,
                defaultPack.mrp,
                1
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1e4631] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#153323]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
