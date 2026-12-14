import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Stethoscope } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const BLOG_CATEGORIES = [
  "All Topics",
  "Hostel Nutrition",
  "Exam Wellness",
  "Ingredient Deep-Dive",
  "Nutrition Basics",
] as const;

export function AyurvedaHubPage() {
  const { articles } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>("All Topics");

  const filtered =
    selectedCategory === "All Topics"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="pb-16">
      <section className="border-b border-[#e6dfd2] bg-[#f2ece1] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#1e4631]">
                <BookOpen className="h-4 w-4 text-[#b86b35]" />
                Health &amp; Nutrition Hub
              </span>
              <h1 className="font-display mt-4 text-4xl font-bold text-[#1c231f] sm:text-5xl">
                Practical Nutrition &amp; Healthy Eating Guides for Everyday Life
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#56625a] sm:text-base">
                Read simple, science-backed healthy food articles written by our
                doctor team—covering smart snacking, clean label reading, steady
                energy, and better digestion for students and busy routines.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {BLOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      selectedCategory === cat
                        ? "bg-[#1e4631] text-white"
                        : "border border-[#d7ccb8] bg-white text-[#1c231f] hover:border-[#1e4631]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#dfd5c4] bg-white shadow-md">
                <img
                  src="/images/ayurveda-hub.jpg"
                  alt="Ayurvedic herbs, mortar and pestle, and herbal kadha"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              to={`/ayurveda-hub/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#e6dfd2] bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#f2ece1]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                  <span>{article.category}</span>
                  <span className="text-[#56625a]">
                    {article.readTime} • {article.publishedAt}
                  </span>
                </div>
                <h2 className="font-display mt-2.5 text-2xl font-bold leading-snug text-[#1c231f] group-hover:text-[#1e4631] sm:text-3xl">
                  {article.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#56625a]">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#f2ece1] pt-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1e4631]">
                    <Stethoscope className="h-4 w-4 text-[#b86b35]" />
                    {article.author.name}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1e4631]">
                    Read Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
