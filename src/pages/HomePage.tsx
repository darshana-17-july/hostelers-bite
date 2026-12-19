import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Leaf,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export function HomePage() {
  const { products, articles, promoConfig, setIsOfferPopupOpen } = useStore();
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const comboProducts = products.filter((p) => p.isCombo);
  const latestArticles = articles.slice(0, 3);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#e6dfd2] bg-gradient-to-b from-[#f5efe4] to-[#faf7f2]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d7ccb8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1e4631] shadow-2xs">
              <Stethoscope className="h-3.5 w-3.5 text-[#b86b35]" />
              Doctor-Crafted Healthy Food • Zero Palm Oil • Zero Refined Sugar
            </div>

            <h1 className="font-display mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-[#1c231f] sm:text-6xl">
              Wholesome Indian Snacks,{" "}
              <span className="text-[#1e4631]">Clean Nutrition</span> for Everyday
              Life.
            </h1>

            <p className="mt-3 inline-flex items-center gap-1.5 text-base font-bold text-[#b86b35] sm:text-lg">
              Healthy Bites, Happy Lives! 🌿
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#56625a]">
              Say goodbye to greasy chips, instant noodles, and sugar crashes.
              Enjoy slow-roasted Makhana, sprouted Ragi Laddoos, high-protein
              Millet Chivda, and kettle-ready Herbal Infusions crafted for great
              taste and everyday wellness—for students, families, and busy lives.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#153323]"
              >
                Shop Healthy Snacks
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop/hostel-survival-wellness-combo"
                className="inline-flex items-center gap-2 rounded-full border border-[#1e4631] bg-white px-6 py-3.5 text-sm font-semibold text-[#1e4631] transition hover:bg-[#f2ece1]"
              >
                Explore Hostel Combo (Save 22%)
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, text: "Zero Palm Oil & Maida" },
                { icon: Leaf, text: "No Refined White Sugar" },
                { icon: Truck, text: "UPI & COD Pan-India" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 rounded-2xl border border-[#e6dfd2] bg-white/80 px-3 py-2.5 text-xs font-semibold text-[#1c231f]"
                >
                  <item.icon className="h-4 w-4 shrink-0 text-[#1e4631]" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#e0d6c5] bg-[#efe8dc] shadow-xl">
              <img
                src="/images/hero-snacks.jpg"
                alt="Hosteler's Bite roasted makhana, ragi energy laddoos, and Ayurvedic herbs"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/40 bg-[#faf7f2]/92 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#b86b35]">
                      Most Loved Hostel Pack
                    </p>
                    <p className="font-display text-xl font-bold text-[#1c231f]">
                      The Hostel Survival Wellness Box
                    </p>
                  </div>
                  <Link
                    to="/shop/hostel-survival-wellness-combo"
                    className="rounded-full bg-[#1e4631] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153323]"
                  >
                    ₹799 • View Box
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIAL OFFERS STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => setIsOfferPopupOpen(true)}
            className="flex items-center gap-4 rounded-3xl border border-[#e6dfd2] bg-[#1e4631] p-5 text-left text-white transition hover:brightness-105"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#d49b35] text-[#153323]">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#d49b35]">
                {promoConfig.badgeText}
              </p>
              <p className="mt-0.5 text-sm font-semibold">
                Flat {promoConfig.discountPercent}% Off on all snacks with code{" "}
                <span className="underline">{promoConfig.couponCode}</span>
              </p>
            </div>
          </button>

          <div className="flex items-center gap-4 rounded-3xl border border-[#e6dfd2] bg-white p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f2ece1] text-[#b86b35]">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                Combo Savings
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#1c231f]">
                Save up to ₹227 on Monthly Hostel Survival Boxes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-3xl border border-[#e6dfd2] bg-white p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f2ece1] text-[#1e4631]">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1e4631]">
                Campus &amp; Home Delivery
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#1c231f]">
                Free Delivery above ₹499 + Cash on Delivery available
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
              BAMS Doctor Formulations
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#1c231f] sm:text-4xl">
              Featured Daily Wellness Bites
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4631] hover:underline"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Shop by Health Goal */}
        <div className="mt-10 rounded-3xl border border-[#e6dfd2] bg-white p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#b86b35]">
                Nutrition Meets Daily Routine
              </p>
              <h3 className="font-display text-2xl font-bold text-[#1c231f]">
                Pick Your Bite by Wellness Goal
              </h3>
            </div>
            <Link
              to="/shop"
              className="text-xs font-bold text-[#1e4631] hover:underline"
            >
              Explore All Goals →
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                goal: "Exam Focus",
                desc: "Brahmi, almonds & slow-release ragi",
              },
              {
                goal: "Late-Night Craving",
                desc: "Light, zero-palm-oil crunch after 10 PM",
              },
              {
                goal: "Gut & Digestion",
                desc: "Ajwain, saunf & light gut-friendly crunch",
              },
              {
                goal: "Immunity & Strength",
                desc: "Tulsi, Lakadong turmeric, dry fruits & kesar",
              },
            ].map((item) => (
              <Link
                key={item.goal}
                to={`/shop?goal=${encodeURIComponent(item.goal)}`}
                className="group rounded-2xl border border-[#e6dfd2] bg-[#faf7f2] p-4 transition hover:border-[#1e4631] hover:bg-[#f2ece1]"
              >
                <p className="text-sm font-bold text-[#1e4631] group-hover:underline">
                  {item.goal}
                </p>
                <p className="mt-1 text-xs text-[#56625a]">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT THE FOUNDERS */}
      <section className="my-12 border-y border-[#e6dfd2] bg-[#f2ece1]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1e4631]">
              <Award className="h-3.5 w-3.5 text-[#b86b35]" />
              Meet Our BAMS Founders
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1c231f] sm:text-4xl">
              Doctor-Crafted Healthy Food for Everyone
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[#56625a] sm:text-base">
              Combining modern nutrition science with wholesome traditional
              ingredients, our BAMS doctor founding team crafts tasty, clean
              snacks so students, professionals, and families never have to
              compromise on health.
            </p>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Dr. Ruchita R. Harde",
                role: "Founder • BAMS",
                image: "/images/founder-ruchita.jpg",
                highlight:
                  "Ayurvedic educator who has taught 10,000+ students, making nutritious food accessible to hostelers.",
              },
              {
                name: "Dr. Akash M. G. Kshirsagar",
                role: "Co-Founder • BAMS",
                image: "/images/cofounder-akash.jpg",
                highlight:
                  "Focuses on Ayurvedic herbs & everyday diets. Philosophy: Taste + Health = Better Living.",
              },
              {
                name: "Dr. Krushna K. S. More",
                role: "Co-Founder • BAMS",
                image: "/images/cofounder-krushna.jpg",
                highlight:
                  "Preventive health & herbal nutrition advocate. Philosophy: Traditional Wisdom + Modern Nutrition = Healthy Living.",
              },
            ].map((doc) => (
              <div
                key={doc.name}
                className="overflow-hidden rounded-3xl border border-[#dfd5c4] bg-white shadow-sm"
              >
                <img
                  src={doc.image}
                  alt={`${doc.name}, ${doc.role}`}
                  className="aspect-[4/4.3] w-full object-cover object-top"
                />
                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#b86b35]">
                    {doc.role}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[#1c231f]">
                    {doc.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#56625a]">
                    {doc.highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-7 py-3 text-sm font-semibold text-white hover:bg-[#153323]"
            >
              Read Full Founders&apos; Story
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#1e4631] bg-white px-6 py-3 text-sm font-semibold text-[#1e4631] hover:bg-[#faf7f2]"
            >
              Ask Our BAMS Team
            </Link>
          </div>
        </div>
      </section>

      {/* 5. COMBO PACKS SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#e6dfd2] bg-white p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
                Best Value for Hostelers &amp; Parents
              </p>
              <h2 className="font-display mt-1 text-3xl font-bold text-[#1c231f]">
                Curated Healthy Combo Boxes
              </h2>
            </div>
            <Link
              to="/shop?category=Healthy+Combo+Packs"
              className="text-sm font-semibold text-[#1e4631] hover:underline"
            >
              See All Combos →
            </Link>
          </div>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {comboProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. AYURVEDA & NUTRITION HUB PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#b86b35]">
              <BookOpen className="h-3.5 w-3.5" />
              Health &amp; Nutrition Hub
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#1c231f] sm:text-4xl">
              Doctor-Written Guides for Everyday Healthy Eating
            </h2>
          </div>
          <Link
            to="/ayurveda-hub"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4631] hover:underline"
          >
            Explore All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latestArticles.map((article) => (
            <Link
              key={article.slug}
              to={`/ayurveda-hub/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#e6dfd2] bg-white transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#f2ece1]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#b86b35]">
                  <span>{article.category}</span>
                  <span className="text-[#56625a]">{article.readTime}</span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-bold leading-snug text-[#1c231f] group-hover:text-[#1e4631]">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#56625a]">
                  {article.excerpt}
                </p>
                <p className="mt-4 border-t border-[#f2ece1] pt-3 text-xs font-semibold text-[#1e4631]">
                  By {article.author.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="border-t border-[#e6dfd2] bg-[#f2ece1] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
              Trusted by Students &amp; Parents
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#1c231f] sm:text-4xl">
              Real Stories from Hostels Across India
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "During my MBBS finals, the Ragi Ashwagandha Laddoos and Turmeric Makhana completely replaced 1 AM instant noodles. Zero bloating the next morning!",
                name: "Ananya Verma",
                tag: "Final Year Medical Student, Nagpur",
              },
              {
                quote:
                  "I send the Hostel Survival Wellness Box to my son in Pune every month. Knowing BAMS doctors formulated it gives me complete peace of mind.",
                name: "Sunita Kulkarni",
                tag: "Parent, Bengaluru",
              },
              {
                quote:
                  "The Ojas Tulsi-Ginger Kadha sachets work straight in my hostel electric kettle. Total lifesaver during winter exams and late coding nights.",
                name: "Siddharth Rao",
                tag: "B.Tech Hostel Resident, Hyderabad",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-3xl border border-[#e0d6c5] bg-white p-6"
              >
                <p className="text-sm leading-relaxed text-[#1c231f]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-[#f2ece1] pt-3">
                  <p className="text-sm font-bold text-[#1e4631]">{t.name}</p>
                  <p className="text-xs text-[#56625a]">{t.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
