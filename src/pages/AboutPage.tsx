import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
} from "lucide-react";

export function AboutPage() {
  return (
    <div className="pb-16">
      <section className="border-b border-[#e6dfd2] bg-[#f2ece1] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#1e4631] shadow-2xs">
            <Stethoscope className="h-4 w-4 text-[#b86b35]" />
            Founded by Dr. Ruchita R. Harde, Dr. Akash M. G. Kshirsagar &amp; Dr. Krushna K. S. More (BAMS)
          </span>
          <h1 className="font-display mt-4 text-4xl font-bold text-[#1c231f] sm:text-6xl">
            Students Should Never Compromise on Health Away From Home.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#56625a]">
            Hosteler&apos;s Bite is a doctor-founded healthy food brand built to
            replace ultra-processed instant snacks with tasty, clean, and
            nutritious everyday food for students, families, and busy people
            everywhere.
          </p>
        </div>
      </section>

      {/* About the Founder */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#e6dfd2] bg-white shadow-lg">
              <img
                src="/images/founder-ruchita.jpg"
                alt="Dr. Ruchita R. Harde, Founder of Hosteler's Bite (BAMS)"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <div className="border-t border-[#e6dfd2] bg-[#1e4631] px-5 py-4 text-white">
                <p className="font-display text-2xl font-bold">
                  Dr. Ruchita R. Harde
                </p>
                <p className="text-xs font-semibold text-[#d49b35]">
                  Founder • Bachelor of Ayurvedic Medicine &amp; Surgery (BAMS)
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
              About the Founder
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#1c231f] sm:text-5xl">
              Dr. Ruchita R. Harde
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#1e4631]">
              Bachelor of Ayurvedic Medicine and Surgery (BAMS) • Ayurvedic Educator
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-[#d7ccb8] bg-[#f2ece1] px-4 py-2.5 text-xs font-bold text-[#1e4631]">
              <GraduationCap className="h-4 w-4 text-[#b86b35]" />
              Ayurvedic Educator Who Has Taught 10,000+ Students
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#56625a] sm:text-base">
              <p>
                Dr. Ruchita R. Harde is an Ayurvedic educator who has taught more
                than <strong className="text-[#1c231f]">10,000 students</strong>{" "}
                so far. Being closely connected with students, she understands
                their everyday struggles, especially when it comes to finding good
                and healthy food while living in hostels.
              </p>
              <p>
                She has always been conscious about health, nutrition, and the
                importance of eating right. She often felt that hostel students
                deserve better food choices than just instant snacks and
                unhealthy alternatives. This thought inspired her to take a small
                step towards making healthy, tasty, and nutritious food more
                accessible to students.
              </p>
              <blockquote className="rounded-2xl border-l-4 border-[#1e4631] bg-white p-4 font-medium italic text-[#1c231f] shadow-2xs">
                &ldquo;Her idea is simple – students should never have to
                compromise on their health just because they live away from
                home.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* About the Co-Founder */}
      <section className="border-t border-[#e6dfd2] bg-[#faf7f2] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
                About the Co-Founder
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-[#1c231f] sm:text-5xl">
                Dr. Akash M. G. Kshirsagar
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#1e4631]">
                Bachelor of Ayurvedic Medicine and Surgery (BAMS) • Ayurveda &amp; Nutrition Lead
              </p>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#56625a] sm:text-base">
                <p>
                  Dr. Akash M. G. Kshirsagar is an Ayurvedic graduate (BAMS)
                  with a strong interest in the connection between Ayurveda,
                  nutrition, and healthy living. With knowledge of Ayurvedic
                  herbs and their practical applications in food, he aims to
                  bring the goodness of Ayurveda into everyday diets.
                </p>
                <p>
                  He believes that healthy eating should not just be about
                  nutrition but also about taste, quality, and overall
                  well-being. His vision is to make Indian students, especially
                  those living in hostels, healthier through tasty, nutritious,
                  and Ayurveda-inspired food choices.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#e6dfd2] bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                    <Target className="h-4 w-4" />
                    His Mission
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#1e4631]">
                    Making India&apos;s students healthier, one meal at a time.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e6dfd2] bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                    <Sparkles className="h-4 w-4" />
                    His Philosophy
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#1e4631]">
                    Taste + Health = Better Living.
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#e6dfd2] bg-white shadow-lg">
                <img
                  src="/images/cofounder-akash.jpg"
                  alt="Dr. Akash M. G. Kshirsagar, Co-Founder of Hosteler's Bite (BAMS)"
                  className="aspect-[4/4.2] w-full object-cover object-top"
                />
                <div className="border-t border-[#e6dfd2] bg-[#1e4631] px-5 py-4 text-white">
                  <p className="font-display text-2xl font-bold">
                    Dr. Akash M. G. Kshirsagar
                  </p>
                  <p className="text-xs font-semibold text-[#d49b35]">
                    Co-Founder • Bachelor of Ayurvedic Medicine &amp; Surgery (BAMS)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Co-Founder — Dr. Krushna K. S. More */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#e6dfd2] bg-white shadow-lg">
              <img
                src="/images/cofounder-krushna.jpg"
                alt="Dr. Krushna K. S. More, Co-Founder of Hosteler's Bite (BAMS)"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <div className="border-t border-[#e6dfd2] bg-[#1e4631] px-5 py-4 text-white">
                <p className="font-display text-2xl font-bold">
                  Dr. Krushna K. S. More
                </p>
                <p className="text-xs font-semibold text-[#d49b35]">
                  Co-Founder • Bachelor of Ayurvedic Medicine &amp; Surgery (BAMS)
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
              About the Co-Founder
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#1c231f] sm:text-5xl">
              Dr. Krushna K. S. More
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#1e4631]">
              Bachelor of Ayurvedic Medicine and Surgery (BAMS) • Preventive Health &amp; Nutrition
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#56625a] sm:text-base">
              <p>
                Dr. Krushna K. S. More is an Ayurvedic professional who believes
                in bringing traditional Ayurvedic wisdom closer to modern
                lifestyles. With a keen interest in nutrition, herbal
                ingredients, and preventive health, he aims to explore how
                Ayurveda can inspire healthier and more mindful food habits.
              </p>
              <p>
                He strongly believes that good food has the power to improve not
                only physical health but also everyday quality of life. Through
                his vision, he wants to encourage students, particularly those
                living away from home in hostels, to make better food choices
                without compromising on taste and enjoyment.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e6dfd2] bg-white p-4 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                  <Target className="h-4 w-4" />
                  His Mission
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#1e4631]">
                  To inspire healthier student lifestyles through nutritious,
                  delicious, and Ayurveda-inspired food.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e6dfd2] bg-white p-4 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b86b35]">
                  <Sparkles className="h-4 w-4" />
                  His Philosophy
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#1e4631]">
                  Traditional Wisdom + Modern Nutrition = Healthy Living.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Food Philosophy Pillars */}
      <section className="border-y border-[#e6dfd2] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b86b35]">
              Our Vision &amp; Food Philosophy
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#1c231f] sm:text-4xl">
              The 4 Pillars of Every Hosteler&apos;s Bite Recipe
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Leaf,
                title: "Clean, Honest Ingredients",
                desc: "Whole millets, phool makhana, A2 Bilona ghee, dates, dry fruits, and real spices—zero palm oil, zero refined sugar, zero artificial colours.",
              },
              {
                icon: Sparkles,
                title: "Light, Slow-Roasted Crunch",
                desc: "Gentle temperature-controlled roasting preserves natural nutrition and keeps every bite crisp, delicious, and easy to digest.",
              },
              {
                icon: Microscope,
                title: "Modern Macro Transparency",
                desc: "Every pouch displays honest per-serving protein, fiber, iron, calcium, and 0g added sugar—bridging Ayurveda and modern dietetics.",
              },
              {
                icon: HeartHandshake,
                title: "Hostel-Practical Packaging",
                desc: "Moisture-lock pouches and electric-kettle friendly infusions designed for shared rooms, libraries, and travel bags.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-[#e6dfd2] bg-[#faf7f2] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1e4631] text-white">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-[#1c231f]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#56625a]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-14 text-center sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-[#1e4631] px-6 py-12 text-white sm:px-12">
          <Award className="mx-auto h-10 w-10 text-[#d49b35]" />
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            Our Vision: Healthy Bites, Happy Lives! 🌿
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#d7e0da] sm:text-base">
            Whether you are studying 12 hours a day in a hostel, working late shifts,
            or sending a monthly care box to your child—we promise snacks you can
            trust with your eyes closed.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#d49b35] px-7 py-3 text-sm font-bold text-[#153323] transition hover:brightness-105"
            >
              Browse All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/ayurveda-hub"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Read Doctor Articles
            </Link>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#c2cfc7]">
            <ShieldCheck className="h-4 w-4 text-[#d49b35]" />
            Small-batch crafted • Lab tested for purity &amp; freshness
          </div>
        </div>
      </section>
    </div>
  );
}
