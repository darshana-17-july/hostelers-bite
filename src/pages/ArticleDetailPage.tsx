import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Stethoscope } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { articles, products } = useStore();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-bold text-[#1c231f]">
          Article Not Found
        </h1>
        <Link
          to="/ayurveda-hub"
          className="mt-5 inline-flex rounded-full bg-[#1e4631] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Nutrition Hub
        </Link>
      </div>
    );
  }

  const recommended = article.recommendedProductSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article className="pb-16">
      <div className="border-b border-[#e6dfd2] bg-[#f2ece1] py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/ayurveda-hub"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1e4631] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Health &amp; Nutrition Hub
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#b86b35]">
            <span>{article.category}</span>
            <span className="text-[#8a948d]">•</span>
            <span className="text-[#56625a]">{article.readTime}</span>
            <span className="text-[#8a948d]">•</span>
            <span className="text-[#56625a]">{article.publishedAt}</span>
          </div>

          <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-[#1c231f] sm:text-5xl">
            {article.title}
          </h1>

          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#dfd5c4] bg-white px-4 py-3 sm:inline-flex">
            <Stethoscope className="h-5 w-5 text-[#1e4631]" />
            <div>
              <p className="text-xs font-bold text-[#1c231f]">
                {article.author.name}
              </p>
              <p className="text-[11px] text-[#56625a]">
                {article.author.credentials} • {article.author.role}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#e6dfd2] bg-white">
          <img
            src={article.image}
            alt={article.title}
            className="aspect-[16/9] w-full object-cover object-top"
          />
        </div>

        <div className="mt-8 rounded-3xl border border-[#d7ccb8] bg-[#f2ece1] p-6">
          <h2 className="font-display text-2xl font-bold text-[#1e4631]">
            Doctor&apos;s Key Takeaways
          </h2>
          <ul className="mt-3 space-y-2">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-[#1c231f]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e4631]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-[#1c231f] sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-[#56625a]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {recommended.length > 0 && (
          <div className="mt-14 border-t border-[#e6dfd2] pt-10">
            <h2 className="font-display text-3xl font-bold text-[#1c231f]">
              Doctor-Recommended Snacks From This Guide
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {recommended.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
